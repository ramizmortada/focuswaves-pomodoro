interface SettingGroupProps {
    label: string;
    id: string;
    type: 'number' | 'dropdown';
    min?: number;
    max?: number;
    defaultValue?: string | number;
    children?: React.ReactNode;
  }
  
  export default function SettingGroup({ label, id, type, min, max, defaultValue, children }: SettingGroupProps) {
    return (
      <div className="setting-group flex flex-col gap-2">
        <label htmlFor={id} className="text-left text-sm">{label}</label>
        {type === 'number' ? (
          <input 
            type="number" 
            id={id} 
            min={min} 
            max={max} 
            defaultValue={defaultValue}
            aria-label={label}
            className="w-full px-3 h-8 border border-gray-200 rounded"
          />
        ) : children}
      </div>
    );
  }