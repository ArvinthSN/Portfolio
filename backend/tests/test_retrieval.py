import unittest

from app.main import retrieve


class RetrievalTests(unittest.TestCase):
    def test_harness_query_finds_harness_source(self):
        results = retrieve("What is Harness Engineering?")
        self.assertTrue(results)
        self.assertEqual(results[0]["id"], "P03")

    def test_openspec_query_finds_spec_source(self):
        results = retrieve("OpenSpec specification workflow")
        self.assertTrue(any(item["id"] == "P02" for item in results))

    def test_unrelated_query_returns_no_sources(self):
        self.assertEqual(retrieve("weather forecast for tomorrow"), [])

    def test_financial_privacy_query_finds_privacy_source(self):
        results = retrieve("personal stock holdings and broker information")
        self.assertTrue(any(item["id"] == "P07" for item in results))


if __name__ == "__main__":
    unittest.main()
