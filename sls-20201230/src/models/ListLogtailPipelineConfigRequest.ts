// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListLogtailPipelineConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the pipeline configuration.
   * 
   * @example
   * logtail-config-sample
   */
  configName?: string;
  /**
   * @remarks
   * Specifies the type of configuration to query.
   * 
   * @example
   * audit
   */
  configType?: string;
  /**
   * @remarks
   * The name of the Logstore.
   * 
   * @example
   * test-logstore
   */
  logstoreName?: string;
  /**
   * @remarks
   * The offset.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The number of pipeline configurations per page.
   * 
   * @example
   * 20
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      configName: 'configName',
      configType: 'configType',
      logstoreName: 'logstoreName',
      offset: 'offset',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configName: 'string',
      configType: 'string',
      logstoreName: 'string',
      offset: 'number',
      size: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

