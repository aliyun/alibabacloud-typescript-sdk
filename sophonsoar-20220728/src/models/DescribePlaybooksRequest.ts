// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePlaybooksRequest extends $dara.Model {
  /**
   * @remarks
   * The status of the playbook. Valid values:
   * 
   * - **1**: Enabled.
   * - **0**: Disabled.
   * 
   * @example
   * 1
   */
  active?: number;
  /**
   * @remarks
   * The end time of the query. Format: 13-digit timestamp.
   * 
   * @example
   * 1683858064361
   */
  endMillis?: number;
  /**
   * @remarks
   * The language type of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The name of the playbook.
   * 
   * @example
   * demo_playbook
   */
  name?: string;
  /**
   * @remarks
   * The sort order. Default value: **desc**. Valid values:
   * - **desc**: descending order.
   * - **asc**: ascending order.
   * 
   * @example
   * desc
   */
  order?: string;
  /**
   * @remarks
   * The type of the playbook. Valid values:
   * 
   * - **preset**: predefined playbook.
   * - **user**: custom playbook.
   * 
   * @example
   * user
   */
  ownType?: string;
  /**
   * @remarks
   * The page number from which to start displaying query results. Default value: 1, which indicates that results are displayed starting from page 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of entries per page in a paginated query. The default number of entries per page is 20. If the PageSize parameter is left empty, 10 entries are returned by default.
   * > Do not leave PageSize empty.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The playbook trigger type. Default value: **query all**. Valid values:
   * - **template-incident**: security incident.
   * - **template-ip**: IP entity.
   * - **template-file**: file entity.
   * - **template-process**: process entity.
   * - **template-alert**: security alert.
   * - **template-domain**: domain entity.
   * - **template-container**: container entity.
   * - **template-host**: host entity.
   * - **template-custom**: custom.
   * 
   * @example
   * template-alert
   */
  paramTypes?: string;
  /**
   * @remarks
   * The UUID of the playbook.
   * >You can call the [CreatePlaybook](~~CreatePlaybook~~) operation to obtain this parameter.
   * 
   * @example
   * 8baa6cff-319e-4ede-97bc-1xxxxxx
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The collection of playbook UUIDs. A maximum of 100 UUIDs are supported. Separate multiple UUIDs with commas (,).
   * 
   * @example
   * 8baa6cff-319e-4ede-97bc-1xxxxxx,8rrt6cff-319e-4ede-97bc-1xxxxxx
   */
  playbookUuids?: string;
  /**
   * @remarks
   * The sorting basis. Default value: **1**. Valid values:
   * - **1**: last modified time.
   * - **2**: last execution time.
   * 
   * @example
   * 1
   */
  sort?: number;
  /**
   * @remarks
   * The start time of the query. Format: 13-digit timestamp.
   * 
   * @example
   * 1683526277415
   */
  startMillis?: number;
  static names(): { [key: string]: string } {
    return {
      active: 'Active',
      endMillis: 'EndMillis',
      lang: 'Lang',
      name: 'Name',
      order: 'Order',
      ownType: 'OwnType',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      paramTypes: 'ParamTypes',
      playbookUuid: 'PlaybookUuid',
      playbookUuids: 'PlaybookUuids',
      sort: 'Sort',
      startMillis: 'StartMillis',
    };
  }

  static types(): { [key: string]: any } {
    return {
      active: 'number',
      endMillis: 'number',
      lang: 'string',
      name: 'string',
      order: 'string',
      ownType: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      paramTypes: 'string',
      playbookUuid: 'string',
      playbookUuids: 'string',
      sort: 'number',
      startMillis: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

