// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetGlobalConfigResponseBodyGlobalConfig extends $dara.Model {
  /**
   * @remarks
   * The name of the configuration item queried in this request.
   * 
   * @example
   * observability_config
   */
  globalConfigName?: string;
  /**
   * @remarks
   * The value of the configuration item. The observability configuration is returned as a JSON object string. This value may be empty if the configuration item does not have a corresponding value.
   * 
   * @example
   * {"observabilityEnabled":true,"healthObservabilityEnabled":true,"meteringObservabilityEnabled":false,"observabilityTtl":30,"observabilityLang":"zh","observabilityRegionId":"cn-hangzhou"}
   */
  globalConfigValue?: string;
  static names(): { [key: string]: string } {
    return {
      globalConfigName: 'GlobalConfigName',
      globalConfigValue: 'GlobalConfigValue',
    };
  }

  static types(): { [key: string]: any } {
    return {
      globalConfigName: 'string',
      globalConfigValue: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetGlobalConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The queried global configuration.
   */
  globalConfig?: GetGlobalConfigResponseBodyGlobalConfig;
  /**
   * @remarks
   * The unique identifier of the request, which can be used for troubleshooting.
   * 
   * @example
   * 4A15D31E-B38B-5F7F-8DC0-1C74408875AA
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      globalConfig: 'GlobalConfig',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      globalConfig: GetGlobalConfigResponseBodyGlobalConfig,
      requestId: 'string',
    };
  }

  validate() {
    if(this.globalConfig && typeof (this.globalConfig as any).validate === 'function') {
      (this.globalConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

