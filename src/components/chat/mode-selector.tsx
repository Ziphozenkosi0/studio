import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ChatMode } from './chat-interface';

interface ModeSelectorProps {
  mode: ChatMode;
  onModeChange: (mode: ChatMode) => void;
}

export function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-muted-foreground">Mode:</span>
      <Select value={mode} onValueChange={(value) => onModeChange(value as ChatMode)}>
        <SelectTrigger className="w-[180px] bg-card">
          <SelectValue placeholder="Select a mode" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="tutor">AI Tutor</SelectItem>
          <SelectItem value="eli5">Explain Like I'm 5</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
