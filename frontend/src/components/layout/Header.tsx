const Header = () => {
  return (
    <header className="h-[60px] bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <h1 className="text-xl font-bold text-gray-800">Chronowork</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">個人タスク・時間管理</span>
      </div>
    </header>
  );
};

export default Header;
