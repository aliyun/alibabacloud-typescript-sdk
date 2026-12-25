// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { MergeContactGroup } from "./MergeContactGroup";
import { MergeContact } from "./MergeContact";
import { MergeOncallSchedule } from "./MergeOncallSchedule";
import { MergeRobot } from "./MergeRobot";
import { MergeWebhook } from "./MergeWebhook";


export class SyncNotifyTargetFromV1ManuallyResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The contact group conflicts detected during this synchronization. The key is the contact group identifier `identifier`, and the value is the list of conflict records for the identifier.
   * 
   * @example
   * {"group1":[{"identifier":"group1","name":"O&M contact group","source":"OBS"},{"identifier":"group1","name":"group1","source":"CMS"}]}
   */
  conflictContactGroups?: { [key: string]: MergeContactGroup[] };
  /**
   * @remarks
   * The contact conflicts detected during this synchronization. The key is the contact identifier `identifier`, and the value is the list of conflict records for the identifier.
   * 
   * @example
   * {"contact1":[{"identifier":"contact1","name":"John ARMS","source":"ARMS"},{"identifier":"contact1","name":"John SLS","source":"SLS"}]}
   */
  conflictContacts?: { [key: string]: MergeContact[] };
  /**
   * @remarks
   * The identifier conflicts of duty schedules. The key is the duty schedule identifier `identifier`, and the value is the list of source schedules that share the same identifier with existing schedules in CloudMonitor 2.0.
   * 
   * @example
   * {"ops-oncall":[{"identifier":"ops-oncall","name":"ops-oncall","source":"CMS"}]}
   */
  conflictDuties?: { [key: string]: MergeOncallSchedule[] };
  /**
   * @remarks
   * The notification robot conflicts detected during this synchronization. The key is the configuration identifier `identifier`, and the value is the list of conflict-related records for the identifier.
   * 
   * @example
   * {"robot-demo-1":[{"identifier":"robot-demo-1","name":"Cloud monitoring alert robot","source":"OBS"},{"identifier":"robot-demo-1","name":"ARMS alert robot","source":"ARMS"}]}
   */
  conflictRobots?: { [key: string]: MergeRobot[] };
  /**
   * @remarks
   * The custom webhook conflicts detected during this synchronization. The key is the configuration identifier `identifier`, and the value is the list of conflict-related records for the identifier.
   * 
   * @example
   * {"webhook1":[{"identifier":"webhook1","name":"Cloud monitoring alert callback","source":"OBS"},{"identifier":"webhook1","name":"ARMS alert callback","source":"ARMS"}]}
   */
  conflictWebhooks?: { [key: string]: MergeWebhook[] };
  /**
   * @remarks
   * The list of contact groups merged into CloudMonitor 2.0 during this synchronization.
   */
  mergedContactGroups?: MergeContactGroup[];
  /**
   * @remarks
   * The list of contacts merged into CloudMonitor 2.0 during this synchronization.
   */
  mergedContacts?: MergeContact[];
  /**
   * @remarks
   * The list of duty schedules generated for CloudMonitor 2.0 during this synchronization.
   */
  mergedDuties?: MergeOncallSchedule[];
  /**
   * @remarks
   * The list of notification robots merged into CloudMonitor 2.0 during this synchronization.
   */
  mergedRobots?: MergeRobot[];
  /**
   * @remarks
   * The list of custom webhooks merged into CloudMonitor 2.0 during this synchronization.
   */
  mergedWebhooks?: MergeWebhook[];
  static names(): { [key: string]: string } {
    return {
      conflictContactGroups: 'conflictContactGroups',
      conflictContacts: 'conflictContacts',
      conflictDuties: 'conflictDuties',
      conflictRobots: 'conflictRobots',
      conflictWebhooks: 'conflictWebhooks',
      mergedContactGroups: 'mergedContactGroups',
      mergedContacts: 'mergedContacts',
      mergedDuties: 'mergedDuties',
      mergedRobots: 'mergedRobots',
      mergedWebhooks: 'mergedWebhooks',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conflictContactGroups: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': MergeContactGroup } },
      conflictContacts: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': MergeContact } },
      conflictDuties: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': MergeOncallSchedule } },
      conflictRobots: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': MergeRobot } },
      conflictWebhooks: { 'type': 'map', 'keyType': 'string', 'valueType': { 'type': 'array', 'itemType': MergeWebhook } },
      mergedContactGroups: { 'type': 'array', 'itemType': MergeContactGroup },
      mergedContacts: { 'type': 'array', 'itemType': MergeContact },
      mergedDuties: { 'type': 'array', 'itemType': MergeOncallSchedule },
      mergedRobots: { 'type': 'array', 'itemType': MergeRobot },
      mergedWebhooks: { 'type': 'array', 'itemType': MergeWebhook },
    };
  }

  validate() {
    if(this.conflictContactGroups) {
      $dara.Model.validateMap(this.conflictContactGroups);
    }
    if(this.conflictContacts) {
      $dara.Model.validateMap(this.conflictContacts);
    }
    if(this.conflictDuties) {
      $dara.Model.validateMap(this.conflictDuties);
    }
    if(this.conflictRobots) {
      $dara.Model.validateMap(this.conflictRobots);
    }
    if(this.conflictWebhooks) {
      $dara.Model.validateMap(this.conflictWebhooks);
    }
    if(Array.isArray(this.mergedContactGroups)) {
      $dara.Model.validateArray(this.mergedContactGroups);
    }
    if(Array.isArray(this.mergedContacts)) {
      $dara.Model.validateArray(this.mergedContacts);
    }
    if(Array.isArray(this.mergedDuties)) {
      $dara.Model.validateArray(this.mergedDuties);
    }
    if(Array.isArray(this.mergedRobots)) {
      $dara.Model.validateArray(this.mergedRobots);
    }
    if(Array.isArray(this.mergedWebhooks)) {
      $dara.Model.validateArray(this.mergedWebhooks);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SyncNotifyTargetFromV1ManuallyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The synchronization results of notification recipients, including the merge results and conflict records for contacts, contact groups, custom webhooks, notification robots, and duty schedules.
   */
  data?: SyncNotifyTargetFromV1ManuallyResponseBodyData;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * A6F2C4D1-9A13-4D23-8B67-1A2B3C4D5E6F
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: SyncNotifyTargetFromV1ManuallyResponseBodyData,
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

