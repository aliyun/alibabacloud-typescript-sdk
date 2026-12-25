// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DLCatalog extends $dara.Model {
  /**
   * @remarks
   * Data catalog description.
   * 
   * @example
   * init default catalog
   */
  description?: string;
  /**
   * @remarks
   * Data catalog storage path.
   * 
   * @example
   * oss://xxxx
   */
  location?: string;
  /**
   * @remarks
   * Data catalog name.
   * 
   * @example
   * hive
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      location: 'Location',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      location: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

