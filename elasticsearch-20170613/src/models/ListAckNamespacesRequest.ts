// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAckNamespacesRequest extends $dara.Model {
  /**
   * @remarks
   * **[Deprecated]** The page number.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * **[Deprecated]** The number of entries per page.
   * 
   * @example
   * 10
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      page: 'page',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      page: 'number',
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

