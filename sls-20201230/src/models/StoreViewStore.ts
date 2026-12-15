// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class StoreViewStore extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud account ID.
   * 
   * @example
   * 1033492918376035
   */
  accountId?: string;
  /**
   * @remarks
   * The project name.
   * 
   * This parameter is required.
   * 
   * @example
   * ali-test-project
   */
  project?: string;
  /**
   * @remarks
   * The query and filter statement.
   * 
   * @example
   * job: IT | select name, age, gender from log
   */
  query?: string;
  /**
   * @remarks
   * The Logstore or Metricstore name.
   * 
   * This parameter is required.
   * 
   * @example
   * my-logstore
   */
  storeName?: string;
  static names(): { [key: string]: string } {
    return {
      accountId: 'accountId',
      project: 'project',
      query: 'query',
      storeName: 'storeName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountId: 'string',
      project: 'string',
      query: 'string',
      storeName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

