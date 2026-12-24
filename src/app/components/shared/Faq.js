export const Accordian = ({ accData }) => {
  if (!accData?.length) return null;
  return (
    <div className="px-2 pb-3 mt-2">
      <h2 className="text-3xl font-bold text-center">Frequently asked questions</h2>
      <div>
        {accData?.map((acc, i) => (
          <div key={i} className="border-b">
            <div className="mb-2">
              <h3 className="font-bold text-base">{acc?.name}</h3>
            </div>
            <div className="mb-2">
              <div>{acc?.acceptedAnswer?.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
