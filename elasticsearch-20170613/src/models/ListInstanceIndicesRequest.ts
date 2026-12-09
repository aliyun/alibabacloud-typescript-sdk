// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListInstanceIndicesRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to retrieve all indexes. Valid values:
   * 
   * - true: Returns the list of indexes, including system indexes.
   * 
   * - false: Returns the list of indexes, excluding system indexes. This is the default value.
   * 
   * @example
   * false
   */
  all?: boolean;
  /**
   * @remarks
   * Specifies whether to view only managed indexes. Valid values:
   * 
   * - true: Views only managed indexes.
   * 
   * - false: Views all indexes. This is the default value.
   * 
   * @example
   * false
   */
  isManaged?: boolean;
  /**
   * @remarks
   * Specifies whether to view only OpenStore cold-phase indexes. Valid values:
   * 
   * - true: Views only OpenStore cold-phase indexes.
   * 
   * - false: Views all indexes. This is the default value.
   * 
   * @example
   * false
   */
  isOpenstore?: boolean;
  /**
   * @remarks
   * The name of the index. Fuzzy matching is supported.
   * 
   * @example
   * log-0001
   */
  name?: string;
  /**
   * @remarks
   * The page number. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  page?: number;
  /**
   * @remarks
   * The number of entries to return on each page in a paging query. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 15
   */
  size?: number;
  static names(): { [key: string]: string } {
    return {
      all: 'all',
      isManaged: 'isManaged',
      isOpenstore: 'isOpenstore',
      name: 'name',
      page: 'page',
      size: 'size',
    };
  }

  static types(): { [key: string]: any } {
    return {
      all: 'boolean',
      isManaged: 'boolean',
      isOpenstore: 'boolean',
      name: 'string',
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

