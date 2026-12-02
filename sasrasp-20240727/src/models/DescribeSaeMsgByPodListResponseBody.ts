// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSaeMsgByPodListResponseBodyPodAccessRaspList extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the pod is integrated with Runtime Application Self-Protection (RASP). Valid values:
   * - true: Integrated.
   * - false: Not integrated.
   */
  accessRaspState?: boolean;
  /**
   * @remarks
   * The pod UID of the SAE instance.
   * 
   * @example
   * pod-id-test
   */
  podId?: string;
  static names(): { [key: string]: string } {
    return {
      accessRaspState: 'AccessRaspState',
      podId: 'PodId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessRaspState: 'boolean',
      podId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeSaeMsgByPodListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of RASP accessed states of the SAE instance pods.
   */
  podAccessRaspList?: DescribeSaeMsgByPodListResponseBodyPodAccessRaspList[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * DF0B5683-6BD3-5FDC-AC67-774F8414DF0A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      podAccessRaspList: 'PodAccessRaspList',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      podAccessRaspList: { 'type': 'array', 'itemType': DescribeSaeMsgByPodListResponseBodyPodAccessRaspList },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.podAccessRaspList)) {
      $dara.Model.validateArray(this.podAccessRaspList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

