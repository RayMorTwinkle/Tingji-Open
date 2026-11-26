// Selected recorded fixtures from evals/artifacts/{before,after}.json. Embedded for offline file opening.
const recorded = {
  "nested": {
    "case": "nested_exact",
    "live": {
      "id": 1,
      "startMs": 4000,
      "endMs": 5000,
      "text": "短句"
    },
    "turns": [
      {
        "id": "long",
        "start_ms": 0,
        "end_ms": 10000
      },
      {
        "id": "short",
        "start_ms": 4000,
        "end_ms": 5000
      }
    ],
    "old": [
      {
        "id": "long",
        "text": "短句"
      }
    ],
    "new": [
      {
        "id": "short",
        "text": "短句"
      }
    ]
  },
  "split": {
    "case": "split_once",
    "live": {
      "id": 1,
      "startMs": 0,
      "endMs": 3000,
      "text": "拆分"
    },
    "turns": [
      {
        "id": "a",
        "start_ms": 0,
        "end_ms": 1000
      },
      {
        "id": "b",
        "start_ms": 1000,
        "end_ms": 3000
      }
    ],
    "old": [
      {
        "id": "b",
        "text": "拆分"
      }
    ],
    "new": [
      {
        "id": "b",
        "text": "拆分"
      }
    ]
  },
  "silence": {
    "case": "silence_and_touching_edges",
    "live": {
      "id": 1,
      "startMs": 200,
      "endMs": 300,
      "text": "空隙"
    },
    "turns": [
      {
        "id": "a",
        "start_ms": 0,
        "end_ms": 200
      },
      {
        "id": "b",
        "start_ms": 300,
        "end_ms": 400
      }
    ],
    "old": [],
    "new": []
  }
};
