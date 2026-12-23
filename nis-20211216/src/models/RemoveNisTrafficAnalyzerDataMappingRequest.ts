// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RemoveNisTrafficAnalyzerDataMappingRequest extends $dara.Model {
  /**
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @example
   * dm-1234567890abcdef****
   */
  mappingId?: string;
  static names(): { [key: string]: string } {
    return {
      dryRun: 'DryRun',
      mappingId: 'MappingId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dryRun: 'boolean',
      mappingId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

