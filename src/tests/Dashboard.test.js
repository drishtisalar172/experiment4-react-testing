import renderer from "react-test-renderer";
import Dashboard from "../components/Dashboard";

test("matches snapshot for loading state", () => {
  const tree = renderer.create(<Dashboard loading={true} />).toJSON();
  expect(tree).toMatchSnapshot();
});

test("matches snapshot for data loaded", () => {
  const tree = renderer
    .create(<Dashboard loading={false} data="Welcome User" />)
    .toJSON();
  expect(tree).toMatchSnapshot();
});