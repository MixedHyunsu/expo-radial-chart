import { registerWebModule, NativeModule } from 'expo';

import { ExpoRadialChartModuleEvents } from './ExpoRadialChart.types';

class ExpoRadialChartModule extends NativeModule<ExpoRadialChartModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoRadialChartModule, 'ExpoRadialChartModule');
