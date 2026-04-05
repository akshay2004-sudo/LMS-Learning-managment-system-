package com.example.backend.repo;

import com.example.backend.model.Result;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Repository;

import java.io.File;
import java.util.*;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class ResultRepo {

    private final File storage = new File("data/results.json");
    private final ObjectMapper mapper = new ObjectMapper();
    private final Map<Long, Result> store = new HashMap<>();
    private final AtomicLong idGen = new AtomicLong(1);

    public ResultRepo() {
        try {
            if (storage.exists()) {
                // Load existing JSON results
                List<Result> list = mapper.readValue(storage, new TypeReference<List<Result>>() {});
                list.forEach(r -> {
                    store.put(r.getId(), r);
                    idGen.updateAndGet(v -> Math.max(v, r.getId() + 1));
                });
            } else {
                // Create folder and empty file
                storage.getParentFile().mkdirs();
                mapper.writeValue(storage, new ArrayList<>());
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public Result save(Result r) {
        if (r.getId() == null) {
            r.setId(idGen.getAndIncrement());
        }
        store.put(r.getId(), r);
        persist();
        return r;
    }

    public List<Result> findAll() {
        return new ArrayList<>(store.values());
    }

    private void persist() {
        try {
            mapper.writerWithDefaultPrettyPrinter().writeValue(storage, findAll());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
