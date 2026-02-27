export default function Footer() {
  return (
    <footer className="bg-cream-100 border-t border-cream-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">👶</span>
            <span className="font-medium text-pink-600">新手爸妈指南</span>
          </div>

          <p className="text-sm text-gray-500 text-center">
            分享怀孕、产后月子和育儿经验 ❤️
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Made with 💕</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
