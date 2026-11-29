// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PipelineOssSource extends $dara.Model {
  /**
   * @remarks
   * The OSS data format. LeRobot identifies the data version from meta/info.json and supports v2.1 in the initial release. MCAP imports exact objects or directories.
   * 
   * @example
   * lerobot
   */
  format?: string;
  /**
   * @remarks
   * Optional. If omitted or set to {}, the default configurations are used.
   * 
   * The following example shows the structure of mcap_mapping, where the key is the camera view and the value is the MCAP topic path.
   * 
   * ```json
   * {
   *   "formatOptions": {
   *     "mcap_mapping": {
   *       "video_camera_right": "/example/camera/right",
   *       "video_camera_left": "/example/camera/left",
   *       "video_camera_head": "/example/camera/head"
   *     }
   *   }
   * }
   * ```
   * 
   * @example
   * {}
   */
  formatOptions?: { [key: string]: any };
  /**
   * @remarks
   * The region where the OSS bucket is located.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The ARN of the RAM role used to access OSS. The role must belong to the current authenticated account and have the required OSS access permissions for the target data.
   * 
   * @example
   * acs:ram::1234567890123456:role/oss-reader
   */
  roleArn?: string;
  /**
   * @remarks
   * The OSS URI in the format of oss://<bucket>/<path>. LeRobot accepts package directories or parent directories, and the batch scope includes direct candidate packages in the first batch of OSS list results. MCAP accepts exact object keys ending with .mcap or directories ending with /, where directories match only direct .mcap objects.
   * 
   * @example
   * oss://example-bucket/robot-datasets/example/
   */
  uri?: string;
  static names(): { [key: string]: string } {
    return {
      format: 'format',
      formatOptions: 'formatOptions',
      region: 'region',
      roleArn: 'roleArn',
      uri: 'uri',
    };
  }

  static types(): { [key: string]: any } {
    return {
      format: 'string',
      formatOptions: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      region: 'string',
      roleArn: 'string',
      uri: 'string',
    };
  }

  validate() {
    if(this.formatOptions) {
      $dara.Model.validateMap(this.formatOptions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

