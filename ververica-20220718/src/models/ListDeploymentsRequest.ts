// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDeploymentsRequest extends $dara.Model {
  /**
   * @remarks
   * The UID of the creator.
   * 
   * @example
   * 183899668*******
   */
  creator?: string;
  /**
   * @remarks
   * The execution mode of the deployment.
   * 
   * @example
   * STREAMING
   */
  executionMode?: string;
  /**
   * @remarks
   * The label name.
   * 
   * @example
   * key
   */
  labelKey?: string;
  /**
   * @remarks
   * The label values. Separate multiple values with semicolons.
   * 
   * @example
   * value1,value2
   */
  labelValueArray?: string;
  /**
   * @remarks
   * The UID of the modifier.
   * 
   * @example
   * 183899668*******
   */
  modifier?: string;
  /**
   * @remarks
   * The deployment name.
   * 
   * @example
   * vvp_ds_0522
   */
  name?: string;
  /**
   * @remarks
   * The index of the requested page. Minimum value: 1. Default value: 1.
   * 
   * @example
   * 1
   */
  pageIndex?: number;
  /**
   * @remarks
   * The number of elements on the requested page. Maximum value: 100. Minimum value: 1. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The sorting method. Data can be returned in descending order of creation time or modification time.
   * 
   * @example
   * gmt_create
   */
  sortName?: string;
  /**
   * @remarks
   * The latest job status of the deployment.
   * 
   * @example
   * RUNNING
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      creator: 'creator',
      executionMode: 'executionMode',
      labelKey: 'labelKey',
      labelValueArray: 'labelValueArray',
      modifier: 'modifier',
      name: 'name',
      pageIndex: 'pageIndex',
      pageSize: 'pageSize',
      sortName: 'sortName',
      status: 'status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      creator: 'string',
      executionMode: 'string',
      labelKey: 'string',
      labelValueArray: 'string',
      modifier: 'string',
      name: 'string',
      pageIndex: 'number',
      pageSize: 'number',
      sortName: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

