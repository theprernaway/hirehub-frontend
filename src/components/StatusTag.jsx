export default function StatusTag({ status }) {
  const cls = `tag tag-${status.toLowerCase()}`;
  return <span className={cls}>{status}</span>;
}
