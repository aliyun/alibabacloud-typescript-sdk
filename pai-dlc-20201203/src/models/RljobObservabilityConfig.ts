// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RLJobObservabilityConfig extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the Ray Dashboard entry point. The default value is true for the Ray backend and false for the Monarch backend. Monarch does not accept true.
   * 
   * @example
   * true
   */
  rayDashboardEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether training observability data collection is enabled. Default value: true.
   * 
   * @example
   * true
   */
  xfuseEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      rayDashboardEnabled: 'RayDashboardEnabled',
      xfuseEnabled: 'XfuseEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rayDashboardEnabled: 'boolean',
      xfuseEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

