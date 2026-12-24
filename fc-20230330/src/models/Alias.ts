// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Alias extends $dara.Model {
  /**
   * @remarks
   * The weight of the canary release version.
   */
  additionalVersionWeight?: { [key: string]: number };
  /**
   * @remarks
   * The alias.
   * 
   * @example
   * prod
   */
  aliasName?: string;
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 2006-01-02T15:04:05Z07:00
   */
  createdTime?: string;
  /**
   * @remarks
   * The alias description.
   * 
   * @example
   * alias for pre env
   */
  description?: string;
  /**
   * @remarks
   * The modification time.
   * 
   * @example
   * 2006-01-02T15:04:05Z07:00
   */
  lastModifiedTime?: string;
  /**
   * @remarks
   * The version pointed to by the alias.
   * 
   * @example
   * 1
   */
  versionId?: string;
  static names(): { [key: string]: string } {
    return {
      additionalVersionWeight: 'additionalVersionWeight',
      aliasName: 'aliasName',
      createdTime: 'createdTime',
      description: 'description',
      lastModifiedTime: 'lastModifiedTime',
      versionId: 'versionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      additionalVersionWeight: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
      aliasName: 'string',
      createdTime: 'string',
      description: 'string',
      lastModifiedTime: 'string',
      versionId: 'string',
    };
  }

  validate() {
    if(this.additionalVersionWeight) {
      $dara.Model.validateMap(this.additionalVersionWeight);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

