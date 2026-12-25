// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ClearCategoryMountedTablesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the category to be cleared. The category level is not limited. This operation only unmounts all tables under the specified category, including all its descendant categories. The category itself and its hierarchical structure remain unchanged. If the category does not exist, a 404 error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  categoryId?: number;
  /**
   * @remarks
   * Specifies whether to perform a dry run. If this parameter is set to true, the system only counts the number of mount relationships and tables to be cleared without actually clearing them. Default value: false.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  static names(): { [key: string]: string } {
    return {
      categoryId: 'CategoryId',
      dryRun: 'DryRun',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryId: 'number',
      dryRun: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

