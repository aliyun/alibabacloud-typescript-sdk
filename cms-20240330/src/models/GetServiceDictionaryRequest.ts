// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetServiceDictionaryRequest extends $dara.Model {
  /**
   * @remarks
   * The metadata dictionary codes to query. The key of the object is the application ID (PID), and the value is a list of dictionary code strings to query for the application.
   * 
   * @example
   * {"app1":["exc1"]}
   */
  metaKeys?: { [key: string]: any };
  /**
   * @remarks
   * The type of the dictionary to query. Valid values: `exception` (exception), `exceptionType` (exception type), `exceptionMessage` (exception message), `sql` (SQL statement), and `api` (API operation).
   * 
   * This parameter is required.
   * 
   * @example
   * exception
   */
  metaType?: string;
  static names(): { [key: string]: string } {
    return {
      metaKeys: 'metaKeys',
      metaType: 'metaType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      metaKeys: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      metaType: 'string',
    };
  }

  validate() {
    if(this.metaKeys) {
      $dara.Model.validateMap(this.metaKeys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

