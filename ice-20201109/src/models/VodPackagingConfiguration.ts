// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { VodPackagingConfig } from "./VodPackagingConfig";


export class VodPackagingConfiguration extends $dara.Model {
  /**
   * @remarks
   * The name of the packaging configuration. The name must be unique per user, can be up to 128 characters in length, and must be in the `[A-Za-z0-9_-]+` format.
   * 
   * @example
   * example-config
   */
  configurationName?: string;
  /**
   * @remarks
   * The time when the configuration was created. This value is returned by the service.
   * 
   * @example
   * 2024-11-21T06:46:00Z
   */
  createTime?: string;
  /**
   * @remarks
   * The description of the packaging configuration, which specifies the protocol, segment, or business purpose.
   * 
   * @example
   * HLS 6-second segment course video configuration
   */
  description?: string;
  /**
   * @remarks
   * The name of the packaging group to which the configuration belongs. It can be up to 128 characters in length and must be in the `[A-Za-z0-9_-]+` format.
   * 
   * @example
   * example-group
   */
  groupName?: string;
  /**
   * @remarks
   * The specific packaging parameters of the `VodPackagingConfig` type.
   */
  packageConfig?: VodPackagingConfig;
  /**
   * @remarks
   * The packaging type. Valid values:
   * - HLS: HLS protocol playback format.
   * - HLS_CMAF: CMAF playback format for the HLS protocol.
   * - DASH: DASH protocol playback format.
   * 
   * @example
   * HLS
   */
  protocol?: string;
  static names(): { [key: string]: string } {
    return {
      configurationName: 'ConfigurationName',
      createTime: 'CreateTime',
      description: 'Description',
      groupName: 'GroupName',
      packageConfig: 'PackageConfig',
      protocol: 'Protocol',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configurationName: 'string',
      createTime: 'string',
      description: 'string',
      groupName: 'string',
      packageConfig: VodPackagingConfig,
      protocol: 'string',
    };
  }

  validate() {
    if(this.packageConfig && typeof (this.packageConfig as any).validate === 'function') {
      (this.packageConfig as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

