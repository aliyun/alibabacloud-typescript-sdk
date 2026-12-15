// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListApiKeysRequest extends $dara.Model {
  /**
   * @remarks
   * The Logstore to which write access is allowed.
   * 
   * @example
   * test
   */
  allowedStore?: string;
  /**
   * @remarks
   * The offset.
   * 
   * @example
   * 1
   */
  offset?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 10
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      allowedStore: 'allowedStore',
      offset: 'offset',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allowedStore: 'string',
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

