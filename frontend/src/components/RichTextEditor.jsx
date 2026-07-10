import { 
  Bold, Italic, Strikethrough, Code, Link2, Image, 
  List, ListOrdered, AlignLeft, AlignCenter, AlignRight 
} from 'lucide-react';

export default function RichTextEditor({ value, onChange, placeholder }) {
  return (
    <div className="border border-[#D5D8FC] rounded-xl overflow-hidden bg-white focus-within:ring-2 focus-within:ring-[#0066FF]/50 focus-within:border-[#0066FF] transition-all">
      {/* Formatting Toolbar */}
      <div className="flex flex-wrap items-center gap-1 bg-[#F5F6FF] px-3 py-2 border-b border-[#D5D8FC]">
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><Bold size={16} /></button>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><Italic size={16} /></button>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><Strikethrough size={16} /></button>
        <div className="w-px h-5 bg-gray-300 mx-1"></div>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><Code size={16} /></button>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><Link2 size={16} /></button>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><Image size={16} /></button>
        <div className="w-px h-5 bg-gray-300 mx-1"></div>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><ListOrdered size={16} /></button>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><List size={16} /></button>
        <div className="w-px h-5 bg-gray-300 mx-1"></div>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><AlignLeft size={16} /></button>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><AlignCenter size={16} /></button>
        <button type="button" className="p-1.5 text-gray-600 rounded hover:bg-gray-200 transition-colors"><AlignRight size={16} /></button>
      </div>

      {/* Editor Box Area */}
      <textarea
        rows="8"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-4 resize-y focus:outline-none text-sm leading-relaxed text-[#2D3142]"
        required
      />
    </div>
  );
}