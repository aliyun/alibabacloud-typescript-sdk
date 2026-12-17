// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PipelineOssSource extends $dara.Model {
  /**
   * @remarks
   * The OSS data format. `media` represents audio and video, and `mcap` represents MCAP. Each file generates one record. `lerobot` represents LeRobot. Each episode generates one record. The server identifies v2.1 or v3.0 based on `codebase_version` in `meta/info.json` and supports mixed import of both versions.
   * 
   * @example
   * lerobot
   */
  format?: string;
  /**
   * @remarks
   * Optional. All formats currently use the default import rules. Omit `formatOptions` or pass an empty object `{}`. Passing a non-empty object or other JSON type returns a parameter error. Query pipelines omit empty configurations.
   * 
   * @example
   * {}
   */
  formatOptions?: { [key: string]: any };
  /**
   * @remarks
   * The region where the OSS bucket resides.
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
   * The OSS address in the format `oss://<bucket>/<path>`.
   * 
   * - `media` and `mcap` support a single file or a directory ending with `/`. Directories match only files at the current level and do not recursively scan subdirectories. Audio and video addresses must not contain `?` or `#`. File extensions are case-insensitive. MCAP file names must end with lowercase `.mcap`.
   * - `lerobot` supports a single dataset package directory or a parent directory. When a parent directory is specified, only dataset packages in its immediate subdirectories are checked.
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

