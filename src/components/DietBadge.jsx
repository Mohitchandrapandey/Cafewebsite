const COLORS = {
  Vegan: 'bg-emerald-100 text-emerald-700',
  'Gluten-Free': 'bg-amber-100 text-amber-700',
  'Non-Vegetarian': 'bg-[#8a4b3a]/15 text-[#8a4b3a]',
}
export default function DietBadge({ label }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide ${COLORS[label] || 'bg-beige text-cocoa'}`}>
      {label}
    </span>
  )
}
