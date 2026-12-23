// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Address } from "./Address";


export class LocationDateCluster extends $dara.Model {
  /**
   * @remarks
   * The list of addresses in the group.
   */
  addresses?: Address[];
  /**
   * @remarks
   * The creation time of the group.
   * 
   * @example
   * 2022-11-16T13:14:34.882523669+08:00
   */
  createTime?: string;
  /**
   * @remarks
   * The custom ID.
   * 
   * @example
   * user-01
   */
  customId?: string;
  /**
   * @remarks
   * The custom labels.
   * 
   * @example
   * {
   *       "User": "Jane"
   * }
   */
  customLabels?: { [key: string]: any };
  /**
   * @remarks
   * The end time of the group.
   * 
   * @example
   * 2022-05-02T23:59:59.999999999+08:00
   */
  locationDateClusterEndTime?: string;
  /**
   * @remarks
   * The administrative level of the group.
   * 
   * @example
   * province
   */
  locationDateClusterLevel?: string;
  /**
   * @remarks
   * The start time of the group.
   * 
   * @example
   * 2022-05-01T00:00:00+08:00
   */
  locationDateClusterStartTime?: string;
  /**
   * @remarks
   * The ID of the group.
   * 
   * @example
   * location-date-cluster-14f48cb3-079d-4595-80c4-5735284b****
   */
  objectId?: string;
  /**
   * @remarks
   * The user-defined title.
   * 
   * @example
   * One-day trip to Hangzhou
   */
  title?: string;
  /**
   * @remarks
   * The update time of the group.
   * 
   * @example
   * 2022-11-16T13:15:05.65746784+08:00
   */
  updateTime?: string;
  static names(): { [key: string]: string } {
    return {
      addresses: 'Addresses',
      createTime: 'CreateTime',
      customId: 'CustomId',
      customLabels: 'CustomLabels',
      locationDateClusterEndTime: 'LocationDateClusterEndTime',
      locationDateClusterLevel: 'LocationDateClusterLevel',
      locationDateClusterStartTime: 'LocationDateClusterStartTime',
      objectId: 'ObjectId',
      title: 'Title',
      updateTime: 'UpdateTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addresses: { 'type': 'array', 'itemType': Address },
      createTime: 'string',
      customId: 'string',
      customLabels: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      locationDateClusterEndTime: 'string',
      locationDateClusterLevel: 'string',
      locationDateClusterStartTime: 'string',
      objectId: 'string',
      title: 'string',
      updateTime: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.addresses)) {
      $dara.Model.validateArray(this.addresses);
    }
    if(this.customLabels) {
      $dara.Model.validateMap(this.customLabels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

