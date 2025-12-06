/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React from 'react';
import { Presentation } from './components/Presentation';

const App: React.FC = () => {
  return (
    <div className="h-[100dvh] bg-zinc-950 text-zinc-50 selection:bg-blue-500/30 overflow-hidden">
        <Presentation />
    </div>
  );
};

export default App;