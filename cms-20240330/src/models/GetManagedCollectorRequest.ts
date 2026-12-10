// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetManagedCollectorRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to return the effective native YAML. If you set this parameter to true, collector.configYaml is returned. Default value: false, which indicates that the configuration body is not returned.
   * 
   * @example
   * true
   */
  includeConfig?: boolean;
  static names(): { [key: string]: string } {
    return {
      includeConfig: 'includeConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      includeConfig: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

