// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListParametersShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The list of parameter IDs.
   */
  idsShrink?: string;
  /**
   * @remarks
   * The list of full parameter names to query. Exact match by name.
   */
  namesShrink?: string;
  /**
   * @remarks
   * The account ID of the owner.
   * 
   * @example
   * 123456789
   */
  owner?: string;
  /**
   * @remarks
   * The page number. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the workspace to query. This parameter is required when Scope is set to Project. You can obtain the ID by calling the [ListProjects](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListProjects) operation.
   * 
   * @example
   * 1000
   */
  projectId?: number;
  /**
   * @remarks
   * The scope of the parameter. Default value: Project. Other types are not currently supported.
   * 
   * @example
   * Project
   */
  scope?: string;
  /**
   * @remarks
   * The list of fields by which to sort the results. Fields such as modification time and creation time are supported. The format is SortField+SortOrder(Desc/Asc), where Asc can be omitted. Valid values for the sort field:
   * - ModifyTime (Desc/Asc)
   * - CreateTime (Desc/Asc)
   * - Name (Desc/Asc)
   * 
   * @example
   * ModifyTime Desc
   */
  sortBy?: string;
  /**
   * @remarks
   * The type of the parameter. Valid values:
   * - PlainConstant: plaintext constant
   * - SecretConstant: ciphertext constant
   * - Variable: variable
   * 
   * @example
   * PlainConstant
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      idsShrink: 'Ids',
      namesShrink: 'Names',
      owner: 'Owner',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      projectId: 'ProjectId',
      scope: 'Scope',
      sortBy: 'SortBy',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      idsShrink: 'string',
      namesShrink: 'string',
      owner: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      projectId: 'number',
      scope: 'string',
      sortBy: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

