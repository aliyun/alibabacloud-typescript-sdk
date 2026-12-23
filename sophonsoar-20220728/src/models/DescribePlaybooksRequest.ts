// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePlaybooksRequest extends $dara.Model {
  /**
   * @remarks
   * The enabled status of the playbook. Valid values:
   * 
   * - **1**: The playbook is enabled.
   * - **0**: The playbook is disabled.
   * 
   * @example
   * 1
   */
  active?: number;
  /**
   * @remarks
   * The end time of the query. The value is a 13-digit timestamp.
   * 
   * @example
   * 1683858064361
   */
  endMillis?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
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
   * - **desc**: Descending order.
   * - **asc**: Ascending order.
   * 
   * @example
   * desc
   */
  order?: string;
  /**
   * @remarks
   * The type of the playbook. Valid values:
   * 
   * - **preset**: Preset playbook.
   * - **user**: Custom playbook.
   * 
   * @example
   * user
   */
  ownType?: string;
  /**
   * @remarks
   * The page number of the page to return. Default value: 1.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of entries to return per page during paging in a paged query. Default value: 20. If this parameter is left empty, 10 entries are returned by default.
   * > Do not leave this parameter empty.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The trigger method of the playbook. By default, all trigger methods are queried. Valid values:
   * - **template-incident**: Security event.
   * - **template-ip**: IP entity.
   * - **template-file**: File entity.
   * - **template-process**: Process entity.
   * - **template-alert**: Security alert.
   * - **template-domain**: Domain name entity.
   * - **template-container**: Container entity.
   * - **template-host**: Host entity.
   * - **template-custom**: Custom.
   * 
   * @example
   * template-alert
   */
  paramTypes?: string;
  /**
   * @remarks
   * The UUID of the playbook.
   * > You can call the [CreatePlaybook](~~CreatePlaybook~~) operation to obtain this parameter.
   * 
   * @example
   * 8baa6cff-319e-4ede-97bc-1xxxxxx
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The UUIDs of the playbooks. You can specify up to 100 UUIDs. Separate multiple UUIDs with commas (,).
   * 
   * @example
   * 8baa6cff-319e-4ede-97bc-1xxxxxx,8rrt6cff-319e-4ede-97bc-1xxxxxx
   */
  playbookUuids?: string;
  /**
   * @remarks
   * The sorting criterion. Default value: **1**. Valid values:
   * - **1**: Last modification time.
   * - **2**: Last execution time.
   * 
   * @example
   * 1
   */
  sort?: number;
  /**
   * @remarks
   * The start time of the query. The value is a 13-digit timestamp.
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

