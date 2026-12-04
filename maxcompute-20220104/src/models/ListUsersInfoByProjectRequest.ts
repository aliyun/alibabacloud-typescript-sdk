// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUsersInfoByProjectRequest extends $dara.Model {
  /**
   * @remarks
   * The pagination cursor reserved for compatibility with existing calls. The current implementation does not split results based on this value.
   * 
   * @example
   * example_marker
   */
  marker?: string;
  /**
   * @remarks
   * The page size parameter reserved for compatibility with existing calls. Default value: 10. The value must be greater than 0 when specified. The current implementation does not truncate the list based on this value.
   * 
   * @example
   * 10
   */
  maxItem?: number;
  static names(): { [key: string]: string } {
    return {
      marker: 'marker',
      maxItem: 'maxItem',
    };
  }

  static types(): { [key: string]: any } {
    return {
      marker: 'string',
      maxItem: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

