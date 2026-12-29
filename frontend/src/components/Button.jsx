export default function Button({ children, loading, ...props }) {
  return (
    <button className="button button--primary" disabled={loading} {...props}>
      {loading ? (
        <>
          <span className="button__spinner" aria-hidden="true" />
          Signing in…
        </>
      ) : (
        children
      )}
    </button>
  );
}
