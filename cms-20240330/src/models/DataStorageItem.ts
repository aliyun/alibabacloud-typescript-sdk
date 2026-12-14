// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DataStorageItem extends $dara.Model {
  /**
   * @remarks
   * The category of the stored data. For example, trace indicates Tracing Analysis data, and metric indicates metric data.
   * 
   * @example
   * trace
   */
  dataType?: string;
  /**
   * @remarks
   * The name of the Simple Log Service (SLS) project to which the data belongs.
   * 
   * @example
   * proj-xtrace-xxxxx
   */
  project?: string;
  /**
   * @remarks
   * The ID of the region where the storage project is located.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The name of the store, which represents the name of a Logstore or Metricstore. The storage type is specified by storeType.
   * 
   * @example
   * logstore-tracing
   */
  storeName?: string;
  /**
   * @remarks
   * The storage type. For example, logStore indicates a Logstore, and metricStore indicates a Metricstore.
   * 
   * @example
   * logStore
   */
  storeType?: string;
  static names(): { [key: string]: string } {
    return {
      dataType: 'dataType',
      project: 'project',
      regionId: 'regionId',
      storeName: 'storeName',
      storeType: 'storeType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataType: 'string',
      project: 'string',
      regionId: 'string',
      storeName: 'string',
      storeType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

