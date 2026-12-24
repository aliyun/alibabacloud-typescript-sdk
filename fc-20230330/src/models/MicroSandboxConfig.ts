// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { RegistryConfig } from "./RegistryConfig";
import { Step } from "./Step";


export class MicroSandboxConfig extends $dara.Model {
  /**
   * @remarks
   * The ID of the ACR Enterprise Edition image repository instance. It is used in pair with the MicroSandbox image. This parameter is optional. If it is not provided, the server resolves it on demand.
   * 
   * @example
   * cri-xxxxxxxxxx
   */
  acrInstanceId?: string;
  /**
   * @remarks
   * The image address.
   * 
   * @example
   * fc-e2b-registry.cn-hangzhou.cr.aliyuncs.com/runtime/base:v0.0.53
   */
  image?: string;
  /**
   * @remarks
   * The operating system type.
   * 
   * @example
   * linux-amd64
   */
  osType?: string;
  /**
   * @remarks
   * The ready command.
   * 
   * @example
   * curl -fs http://127.0.0.1:8080/health
   */
  readyCommand?: string;
  /**
   * @remarks
   * The image repository configuration.
   */
  registryConfig?: RegistryConfig;
  /**
   * @remarks
   * The start command.
   * 
   * @example
   * /usr/local/bin/start-service
   */
  startCommand?: string;
  /**
   * @remarks
   * The build steps.
   */
  steps?: Step[];
  static names(): { [key: string]: string } {
    return {
      acrInstanceId: 'acrInstanceId',
      image: 'image',
      osType: 'osType',
      readyCommand: 'readyCommand',
      registryConfig: 'registryConfig',
      startCommand: 'startCommand',
      steps: 'steps',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acrInstanceId: 'string',
      image: 'string',
      osType: 'string',
      readyCommand: 'string',
      registryConfig: RegistryConfig,
      startCommand: 'string',
      steps: { 'type': 'array', 'itemType': Step },
    };
  }

  validate() {
    if(this.registryConfig && typeof (this.registryConfig as any).validate === 'function') {
      (this.registryConfig as any).validate();
    }
    if(Array.isArray(this.steps)) {
      $dara.Model.validateArray(this.steps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

