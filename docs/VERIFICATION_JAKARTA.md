# SIMPUL Jakarta · Draft 5

The [production pitch](https://simpul-traffic-monitoring.vercel.app/assets/jakarta/index.html) and the [Fatmawati lab](https://simpul-traffic-monitoring.vercel.app/#overview) serve different purposes. The pitch illustrates a proposed network controller. The lab retains its own A0/A1/A2 scenarios. Neither endpoint sends commands to ITCS or road signs.

## Media provenance

The PDF lists placeholders on slide 5. The matching PPTX contains six silent H.264 clips. Match the embedded shape names and positions before exporting. The slide order maps to PowerPoint media files **1, 2, 3, 6, 4, 5**. The Pluit map and KR260 illustration come from slides 3 and 7.

The fourth scenario (flood without technology) has only 80 decodable frames out of 900 declared. The browser copy keeps 79 frames before the damaged boundary. Do not infer a 30-second total from this excerpt. Replace it only with the complete original, update the poster, duration test and disclosure, and repeat playback verification.

## Checks at fe32329

- `npm.cmd run verify` passed 18 JavaScript suites, the module catalog, standalone generation and syntax validation.
- `npm.cmd run build` checked 92 public files, 58 JavaScript files, 153 imports and 83 offline entries.
- `python -m pytest -q tests/test_jakarta_pitch.py tests/test_build_standalone.py tests/test_api_registry.py` passed 7 tests with local Chrome. FastAPI TestClient served the root navigation and byte ranges. Direct loopback navigation timed out in the sandbox.
- `python -m pytest -q tests/test_readme_integrity.py` passed 2 tests.
- With SIMPUL_TEST_CHROME set to Chrome and SIMPUL_TEST_URL set to the production root, `python -m pytest -q tests/test_jakarta_pitch.py::test_jakarta_pitch` passed. It checked four modes, mobile width, playback, pause and durations for six clips. It does not establish field performance or validate model training.
