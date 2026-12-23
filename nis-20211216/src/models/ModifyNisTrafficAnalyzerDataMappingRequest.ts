// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyNisTrafficAnalyzerDataMappingRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the data source mapping to be modified. You can obtain the ID by calling ListNisTrafficAnalyzerDataMappings.
   * 
   * This parameter is required.
   * 
   * @example
   * dm-1234567890abcdef****
   */
  mappingId?: string;
  /**
   * @remarks
   * The new name of the mapping. If this parameter is omitted, is an empty string, or contains only whitespace characters, the original name remains unchanged. You cannot use these values to clear the name.
   * 
   * @example
   * vpc-flowlog-production
   */
  mappingName?: string;
  static names(): { [key: string]: string } {
    return {
      mappingId: 'MappingId',
      mappingName: 'MappingName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mappingId: 'string',
      mappingName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

