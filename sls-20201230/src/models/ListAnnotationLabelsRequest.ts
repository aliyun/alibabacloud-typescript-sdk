// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAnnotationLabelsRequest extends $dara.Model {
  /**
   * @remarks
   * The starting row for the query.
   * 
   * @example
   * 0
   */
  offset?: number;
  /**
   * @remarks
   * The paging Settings for the number of rows per page in a paged query.
   * 
   * @example
   * 100
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      offset: 'offset',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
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

