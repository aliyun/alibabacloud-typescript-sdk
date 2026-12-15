// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AgentInstanceConfigGrayConfigs } from "./AgentInstanceConfigGrayConfigs";


export class GetAgentInstanceConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The process-level configuration ownership.
   * 
   * @example
   * {
   * 	"workspace": "test-workspace",
   * 	"service": "test-service"
   * }
   */
  attributes?: { [key: string]: string };
  /**
   * @remarks
   * The default configurations.
   * 
   * @example
   * {}
   */
  config?: string;
  /**
   * @remarks
   * The process-level configuration type.
   * 
   * @example
   * apm_biz_trace
   */
  configType?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * The UNIX timestamp in seconds, representing the number of seconds elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1749543828
   */
  createTime?: number;
  /**
   * @remarks
   * The grayscale configuration.
   */
  grayConfigs?: AgentInstanceConfigGrayConfigs[];
  /**
   * @remarks
   * The modification time.
   * 
   * The UNIX timestamp in seconds, representing the number of seconds elapsed since 00:00:00 UTC on January 1, 1970.
   * 
   * @example
   * 1749543828
   */
  lastModifyTime?: number;
  static names(): { [key: string]: string } {
    return {
      attributes: 'attributes',
      config: 'config',
      configType: 'configType',
      createTime: 'createTime',
      grayConfigs: 'grayConfigs',
      lastModifyTime: 'lastModifyTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attributes: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      config: 'string',
      configType: 'string',
      createTime: 'number',
      grayConfigs: { 'type': 'array', 'itemType': AgentInstanceConfigGrayConfigs },
      lastModifyTime: 'number',
    };
  }

  validate() {
    if(this.attributes) {
      $dara.Model.validateMap(this.attributes);
    }
    if(Array.isArray(this.grayConfigs)) {
      $dara.Model.validateArray(this.grayConfigs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

