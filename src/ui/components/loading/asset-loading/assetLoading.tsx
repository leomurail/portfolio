//styles
import "./assetLoading.css";

export default function AssetLoading() {
  return (
    <span className="loading" aria-hidden="true">
      <span className="bar" />
      <span className="bar bar-delayed" />
      <span className="bar" />
    </span>
  );
}
