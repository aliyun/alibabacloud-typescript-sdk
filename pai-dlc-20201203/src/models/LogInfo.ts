// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LogInfo extends $dara.Model {
  /**
   * @remarks
   * The text content of the log.
   * 
   * @example
   * Network is under initialization...
   */
  content?: string;
  /**
   * @remarks
   * The ID of the log, which is used to retrieve the related context.
   * 
   * @example
   * 4|xxxxxx|x|x%xxxxxx-x
   */
  id?: string;
  /**
   * @remarks
   * Indicates whether the log is truncated. A value of true indicates that the log is truncated. A value of false indicates that the log is not truncated.
   */
  isTruncated?: boolean;
  /**
   * @remarks
   * The ID of the pod to which the log belongs.
   * 
   * @example
   * dlcxxxxx-master-0
   */
  podId?: string;
  /**
   * @remarks
   * The UID of the pod to which the log belongs.
   * 
   * @example
   * 94a7cc7c-xxxx-xxxxx-xxxx-xxxxxx
   */
  podUid?: string;
  /**
   * @remarks
   * The source of the log.
   * 
   * @example
   * stderr
   */
  source?: string;
  /**
   * @remarks
   * The timestamp of the log in UTC.
   * 
   * @example
   * 2023-11-21T02:59:42Z
   */
  time?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      id: 'Id',
      isTruncated: 'IsTruncated',
      podId: 'PodId',
      podUid: 'PodUid',
      source: 'Source',
      time: 'Time',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      id: 'string',
      isTruncated: 'boolean',
      podId: 'string',
      podUid: 'string',
      source: 'string',
      time: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

