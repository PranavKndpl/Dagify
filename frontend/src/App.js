import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="w-screen h-screen flex flex-col overflow-hidden">
      <PipelineToolbar />
      <div className="flex-1 relative">
        <PipelineUI />
        <SubmitButton />
      </div>
    </div>
  );
}

export default App;