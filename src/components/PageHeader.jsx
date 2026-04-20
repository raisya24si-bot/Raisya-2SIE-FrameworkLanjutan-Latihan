export default function PageHeader({ title, breadcrumb, children }) {
  const items = Array.isArray(breadcrumb) ? breadcrumb : [breadcrumb];

  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex flex-col">
        <span className="text-3xl font-semibold">{title}</span>

        <div className="mt-2 flex items-center space-x-2 font-medium text-gray-500">
          {items.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <span>{item}</span>
              {index < items.length - 1 && <span>/</span>}
            </div>
          ))}
        </div>
      </div>

      <div>{children}</div>
    </div>
  );
}