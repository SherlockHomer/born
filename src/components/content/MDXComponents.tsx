import type { MDXComponents } from 'mdx/types';

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-bold text-gray-800 mb-6 mt-8 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-semibold text-gray-800 mb-4 mt-8">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-semibold text-gray-700 mb-3 mt-6">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-gray-600 leading-relaxed mb-4">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-none space-y-2 mb-4">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-600">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-gray-600 flex items-start gap-2">
      <span className="text-pink-400 mt-1">•</span>
      <span>{children}</span>
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-pink-300 bg-pink-50 pl-4 py-3 my-4 rounded-r-xl text-gray-700 italic">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="bg-cream-100 text-pink-700 px-1.5 py-0.5 rounded text-sm">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="bg-gray-800 text-gray-100 p-4 rounded-xl overflow-x-auto my-4">
      {children}
    </pre>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-pink-600 hover:text-pink-700 underline decoration-pink-200 hover:decoration-pink-400 transition-colors"
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  ),
  hr: () => <hr className="border-cream-200 my-8" />,
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-800">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-gray-700">{children}</em>,
  table: ({ children }) => (
    <div className="overflow-x-auto my-6">
      <table className="min-w-full border-collapse rounded-xl overflow-hidden">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-pink-50">{children}</thead>
  ),
  tbody: ({ children }) => (
    <tbody className="bg-white">{children}</tbody>
  ),
  tr: ({ children }) => (
    <tr className="border-b border-cream-200 last:border-b-0">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="border border-cream-200 bg-pink-50 px-4 py-3 text-left font-semibold text-gray-700">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-cream-200 px-4 py-3 text-gray-600">
      {children}
    </td>
  ),
};
