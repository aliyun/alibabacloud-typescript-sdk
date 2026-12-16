// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCalendarRequestSchedulePolicy extends $dara.Model {
  /**
   * @remarks
   * The list of normal scheduling dates. For a weak constraint calendar, you must specify at least one normal scheduling date.
   */
  normalDates?: string[];
  /**
   * @remarks
   * The list of non-scheduling dates. Tasks perform dry runs on these dates. Used only for strong constraint calendars.
   */
  skipDates?: string[];
  static names(): { [key: string]: string } {
    return {
      normalDates: 'NormalDates',
      skipDates: 'SkipDates',
    };
  }

  static types(): { [key: string]: any } {
    return {
      normalDates: { 'type': 'array', 'itemType': 'string' },
      skipDates: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.normalDates)) {
      $dara.Model.validateArray(this.normalDates);
    }
    if(Array.isArray(this.skipDates)) {
      $dara.Model.validateArray(this.skipDates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCalendarRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the calendar applies to all workspaces. Default value: false.
   * 
   * Valid values:
   * - true: All workspaces.
   * - false: The workspaces specified by ProjectIds.
   * 
   * @example
   * true
   */
  allProjects?: boolean;
  /**
   * @remarks
   * The description of the scheduling calendar. The description must be 5 to 2,048 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Workday scheduling calendar
   */
  description?: string;
  /**
   * @remarks
   * The end date of the calendar validity period. Format: `yyyy-MM-dd`. Required when Type is set to StrongConstraint. The end date cannot be earlier than the start date, and the interval between the start date and the end date must be less than 5 years.
   * 
   * @example
   * 2026-10-09
   */
  endDate?: string;
  /**
   * @remarks
   * The expiration reminder. Required when Type is set to StrongConstraint. Valid values:
   * 
   * - OneMonthBefore: one month in advance.
   * - OneWeekBefore: one week in advance.
   * - ThreeDaysBefore: three days in advance.
   * 
   * @example
   * OneMonthBefore
   */
  expirationReminder?: string;
  /**
   * @remarks
   * The default scheduling policy for unspecified dates. Required when Type is set to WeakConstraint. Valid values:
   * 
   * - Normal: normal scheduling.
   * - Pause: pause scheduling.
   * - Skip: dry run.
   * 
   * @example
   * Normal
   */
  fallbackPolicy?: string;
  /**
   * @remarks
   * The name of the scheduling calendar. The name must be unique within the current tenant and can be up to 100 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * work_calendar
   */
  name?: string;
  /**
   * @remarks
   * The scheduling policy after the calendar expires. Required when Type is set to StrongConstraint. Valid values:
   * 
   * - Normal: normal scheduling.
   * - Pause: pause scheduling.
   * - Skip: dry run.
   * 
   * @example
   * Skip
   */
  overduePolicy?: string;
  /**
   * @remarks
   * The account ID of the owner.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456789
   */
  owner?: string;
  /**
   * @remarks
   * The IDs of the applicable workspaces.
   * 
   * - Required and cannot be empty when AllProjects is false or not specified.
   * - Leave this parameter empty or pass an empty array when AllProjects is true.
   */
  projectIds?: number[];
  /**
   * @remarks
   * The date scheduling policy. For a strong constraint calendar, the normal scheduling dates and non-scheduling dates must cover every day within the validity period and cannot overlap.
   * 
   * This parameter is required.
   */
  schedulePolicy?: CreateCalendarRequestSchedulePolicy;
  /**
   * @remarks
   * The start date of the calendar validity period. Format: `yyyy-MM-dd`. Required when Type is set to StrongConstraint.
   * 
   * @example
   * 2026-10-08
   */
  startDate?: string;
  /**
   * @remarks
   * The calendar type. Valid values:
   * 
   * - StrongConstraint: strong constraint calendar.
   * - WeakConstraint: weak constraint calendar.
   * 
   * This parameter is required.
   * 
   * @example
   * StrongConstraint
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      allProjects: 'AllProjects',
      description: 'Description',
      endDate: 'EndDate',
      expirationReminder: 'ExpirationReminder',
      fallbackPolicy: 'FallbackPolicy',
      name: 'Name',
      overduePolicy: 'OverduePolicy',
      owner: 'Owner',
      projectIds: 'ProjectIds',
      schedulePolicy: 'SchedulePolicy',
      startDate: 'StartDate',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      allProjects: 'boolean',
      description: 'string',
      endDate: 'string',
      expirationReminder: 'string',
      fallbackPolicy: 'string',
      name: 'string',
      overduePolicy: 'string',
      owner: 'string',
      projectIds: { 'type': 'array', 'itemType': 'number' },
      schedulePolicy: CreateCalendarRequestSchedulePolicy,
      startDate: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.projectIds)) {
      $dara.Model.validateArray(this.projectIds);
    }
    if(this.schedulePolicy && typeof (this.schedulePolicy as any).validate === 'function') {
      (this.schedulePolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

