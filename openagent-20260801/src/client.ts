// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import GatewayClient from '@alicloud/gateway-pop';
import OpenApi from '@alicloud/openapi-core';
import { OpenApiUtil, $OpenApiUtil }from '@alicloud/openapi-core';


import * as $_model from './models/model';
export * from './models/model';

export default class Client extends OpenApi {

  constructor(config: $OpenApiUtil.Config) {
    super(config);
    this._productId = "OpenAgent";
    let gatewayClient = new GatewayClient();
    this._spi = gatewayClient;
    this._endpointRule = "regional";
    this.checkConfig(config);
    this._endpoint = this.getEndpoint("openagent", this._regionId, this._endpointRule, this._network, this._suffix, this._endpointMap, this._endpoint);
  }


  getEndpoint(productId: string, regionId: string, endpointRule: string, network: string, suffix: string, endpointMap: {[key: string ]: string}, endpoint: string): string {
    if (!$dara.isNull(endpoint)) {
      return endpoint;
    }

    if (!$dara.isNull(endpointMap) && !$dara.isNull(endpointMap[regionId])) {
      return endpointMap[regionId];
    }

    return OpenApiUtil.getEndpointRules(productId, regionId, endpointRule, network, suffix);
  }

  /**
   * Cancels a run.
   * 
   * @remarks
   * Cancels a specified run and returns the run status after the cancellation.
   * 
   * @param request - CancelRunRequest
   * @param headers - CancelRunHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CancelRunResponse
   */
  async cancelRunWithOptions(sessionId: string, runId: string, request: $_model.CancelRunRequest, headers: $_model.CancelRunHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CancelRunResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.reason)) {
      body["reason"] = request.reason;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xOpenAgentIdempotencyKey)) {
      realHeaders["X-OpenAgent-Idempotency-Key"] = String(headers.xOpenAgentIdempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CancelRun",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/runs/${$dara.URL.percentEncode(runId)}/cancel`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CancelRunResponse>(await this.callApi(params, req, runtime), new $_model.CancelRunResponse({}));
  }

  /**
   * Cancels a run.
   * 
   * @remarks
   * Cancels a specified run and returns the run status after the cancellation.
   * 
   * @param request - CancelRunRequest
   * @returns CancelRunResponse
   */
  async cancelRun(sessionId: string, runId: string, request: $_model.CancelRunRequest): Promise<$_model.CancelRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CancelRunHeaders({ });
    return await this.cancelRunWithOptions(sessionId, runId, request, headers, runtime);
  }

  /**
   * Creates an attachment upload task for a session.
   * 
   * @remarks
   * Creates an upload task for a single attachment in a specified session and returns the OSS direct form-based upload URL and signature parameters. To send a file to a session in a single request, you must sequentially perform OSS direct form-based upload, call FinishAttachmentsUploadTask, and then call SendMessage.
   * ### Attachment upload limits
   * The default configurations for session attachment uploads are as follows (the actual limits enforced by the server prevail):
   * - **Supported image formats (lowercase file name extensions without a leading dot)**: `jpg`, `jpeg`, `png`, `bmp`, and `webp`.
   * - **Supported document and compressed archive formats (lowercase file name extensions without a leading dot)**:
   *   - Text documents: `md`, `markdown`, `pdf`, `doc`, `docx`, `dot`, `dotx`, `docm`, `dotm`, `rtf`, and `odt`.
   *   - Spreadsheets: `xls`, `xlsx`, `xlsm`, `csv`, and `tsv`.
   *   - Presentations: `ppt`, `pptx`, `potx`, `pptm`, `potm`, and `ppsm`.
   *   - Compressed archives: `zip`, `tar`, `gz`, `tgz`, `bz2`, and `xz`.
   * - **Maximum size of a single file**: `100 MB` (`104,857,600` bytes).
   * - **Maximum number of attachments per session message**: A single message can contain up to **5 images** and **3 documents or compressed archive files**.
   * ### Orchestration flow for session file upload and sending
   * To send a local file to a session and trigger processing, follow these four steps in order (perform Steps 1 to 3 for each file to be sent; if you want to send multiple files in a single message, you can include them all in the `attachments` array in Step 4 after all uploads are confirmed):
   * 1. **Create an upload task (`CreateAttachmentsUploadTask`)**: Pass the `sessionId`, the original file name `sourceName`, and the lowercase file extension without a leading dot `fileExtension` to obtain the `fileId`, `workspacePath`, `uploadUrl`, `formFields`, and `expiresAt`. If the file extension is not allowed, the API directly returns HTTP `400` (`InvalidParameter.FileExtensionNotAllowed`).
   * 2. **Upload the file directly to OSS (`HTTP POST uploadUrl`)**: Before `expiresAt` expires, send a `multipart/form-data` form upload request to `uploadUrl`. You must submit all signature key-value pairs in `formFields` as form fields exactly as they are, and place them before the binary file field `file`. This request is sent directly to OSS and does not carry Alibaba Cloud OpenAPI signature headers. A successful upload returns HTTP `200` or `204`. If the maximum size of a single file is exceeded, OSS returns HTTP `400`.
   * 3. **Confirm upload completion (`FinishAttachmentsUploadTask`)**: Pass the `sessionId`, `fileId`, and the `sourceName`, `fileExtension`, and `workspacePath` that are consistent with those in Step 1 to confirm that the file has been written to the session workspace. You cannot reference the attachment in a message before completing this step.
   * 4. **Send a message with attachments (`SendMessage`)**: Pass the `fileId`, `sourceName`, `fileExtension`, `workspacePath`, and message text `content` in the `attachments` list, and consume the execution progress and results through the SSE event stream. If the number of attachments in a single message exceeds the limit, HTTP `429` `QuotaExceeded.AttachmentCount` is returned.
   * ```python
   * from pathlib import Path
   * import requests
   * def send_file_to_session(openapi_client, session_id: str, local_file_path: str, prompt: str) -> None:
   *     path = Path(local_file_path)
   *     source_name = path.name                        # Example: "report.md"
   *     file_ext = path.suffix.lstrip(".").lower()     # Example: "md" (lowercase, without a leading dot)
   *     # 1. Create a session attachment upload task (POST /openapi/v1/agent/sessions/{sessionId}/attachments/upload-tasks)
   *     create_resp = openapi_client.create_attachments_upload_task(
   *         session_id=session_id,
   *         body={
   *             "sourceName": source_name,
   *             "fileExtension": file_ext,
   *         },
   *     )
   *     upload_task = create_resp["data"]
   *     file_id = upload_task["fileId"]
   *     workspace_path = upload_task["workspacePath"]
   *     # 2. Upload the file directly to OSS via multipart/form-data before expiresAt (no OpenAPI signature headers required)
   *     # Note: All fields in formFields must be submitted as-is and placed before the file field (the default data + files order in requests satisfies this)
   *     with path.open("rb") as file_obj:
   *         oss_resp = requests.post(
   *             upload_task["uploadUrl"],
   *             data=upload_task["formFields"],
   *             files={"file": (source_name, file_obj, "application/octet-stream")},
   *             timeout=60,
   *         )
   *     if oss_resp.status_code not in (200, 204):
   *         raise RuntimeError(f"OSS form upload failed: HTTP {oss_resp.status_code}, {oss_resp.text}")
   *     # 3. Confirm attachment upload completion and write to the session workspace (PUT /openapi/v1/agent/sessions/{sessionId}/attachments/upload-tasks/{fileId}/finish)
   *     openapi_client.finish_attachments_upload_task(
   *         session_id=session_id,
   *         file_id=file_id,
   *         body={
   *             "sourceName": source_name,
   *             "fileExtension": file_ext,
   *             "workspacePath": workspace_path,
   *         },
   *     )
   *     # 4. Send a message with attachments and consume the SSE event stream (POST /openapi/v1/agent/sessions/{sessionId}/messages)
   *     sse_events = openapi_client.send_message(
   *         session_id=session_id,
   *         body={
   *             "type": "MESSAGE",
   *             "content": prompt,
   *             "attachments": [
   *                 {
   *                     "fileId": file_id,
   *                     "sourceName": source_name,
   *                     "fileExtension": file_ext,
   *                     "workspacePath": workspace_path,
   *                 }
   *             ],
   *         },
   *     )
   *     for event in sse_events:
   *         if event["type"] in ("TEXT_MESSAGE_CONTENT", "TEXT_MESSAGE_CHUNK"):
   *             print(event.get("delta", ""), end="", flush=True)
   *         elif event["type"] == "RUN_ERROR":
   *             raise RuntimeError(f"Run error: {event.get(\\"code\\")} - {event.get(\\"message\\")}")
   *         elif event["type"] == "RUN_FINISHED":
   *             # outcome.type being "success" indicates completion; if it is "interrupt", continue replying according to the interrupt protocol
   *             break
   * ```
   * 
   * @param request - CreateAttachmentsUploadTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateAttachmentsUploadTaskResponse
   */
  async createAttachmentsUploadTaskWithOptions(sessionId: string, request: $_model.CreateAttachmentsUploadTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.CreateAttachmentsUploadTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileExtension)) {
      body["fileExtension"] = request.fileExtension;
    }

    if (!$dara.isNull(request.sourceName)) {
      body["sourceName"] = request.sourceName;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateAttachmentsUploadTask",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/attachments/upload-tasks`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateAttachmentsUploadTaskResponse>(await this.callApi(params, req, runtime), new $_model.CreateAttachmentsUploadTaskResponse({}));
  }

  /**
   * Creates an attachment upload task for a session.
   * 
   * @remarks
   * Creates an upload task for a single attachment in a specified session and returns the OSS direct form-based upload URL and signature parameters. To send a file to a session in a single request, you must sequentially perform OSS direct form-based upload, call FinishAttachmentsUploadTask, and then call SendMessage.
   * ### Attachment upload limits
   * The default configurations for session attachment uploads are as follows (the actual limits enforced by the server prevail):
   * - **Supported image formats (lowercase file name extensions without a leading dot)**: `jpg`, `jpeg`, `png`, `bmp`, and `webp`.
   * - **Supported document and compressed archive formats (lowercase file name extensions without a leading dot)**:
   *   - Text documents: `md`, `markdown`, `pdf`, `doc`, `docx`, `dot`, `dotx`, `docm`, `dotm`, `rtf`, and `odt`.
   *   - Spreadsheets: `xls`, `xlsx`, `xlsm`, `csv`, and `tsv`.
   *   - Presentations: `ppt`, `pptx`, `potx`, `pptm`, `potm`, and `ppsm`.
   *   - Compressed archives: `zip`, `tar`, `gz`, `tgz`, `bz2`, and `xz`.
   * - **Maximum size of a single file**: `100 MB` (`104,857,600` bytes).
   * - **Maximum number of attachments per session message**: A single message can contain up to **5 images** and **3 documents or compressed archive files**.
   * ### Orchestration flow for session file upload and sending
   * To send a local file to a session and trigger processing, follow these four steps in order (perform Steps 1 to 3 for each file to be sent; if you want to send multiple files in a single message, you can include them all in the `attachments` array in Step 4 after all uploads are confirmed):
   * 1. **Create an upload task (`CreateAttachmentsUploadTask`)**: Pass the `sessionId`, the original file name `sourceName`, and the lowercase file extension without a leading dot `fileExtension` to obtain the `fileId`, `workspacePath`, `uploadUrl`, `formFields`, and `expiresAt`. If the file extension is not allowed, the API directly returns HTTP `400` (`InvalidParameter.FileExtensionNotAllowed`).
   * 2. **Upload the file directly to OSS (`HTTP POST uploadUrl`)**: Before `expiresAt` expires, send a `multipart/form-data` form upload request to `uploadUrl`. You must submit all signature key-value pairs in `formFields` as form fields exactly as they are, and place them before the binary file field `file`. This request is sent directly to OSS and does not carry Alibaba Cloud OpenAPI signature headers. A successful upload returns HTTP `200` or `204`. If the maximum size of a single file is exceeded, OSS returns HTTP `400`.
   * 3. **Confirm upload completion (`FinishAttachmentsUploadTask`)**: Pass the `sessionId`, `fileId`, and the `sourceName`, `fileExtension`, and `workspacePath` that are consistent with those in Step 1 to confirm that the file has been written to the session workspace. You cannot reference the attachment in a message before completing this step.
   * 4. **Send a message with attachments (`SendMessage`)**: Pass the `fileId`, `sourceName`, `fileExtension`, `workspacePath`, and message text `content` in the `attachments` list, and consume the execution progress and results through the SSE event stream. If the number of attachments in a single message exceeds the limit, HTTP `429` `QuotaExceeded.AttachmentCount` is returned.
   * ```python
   * from pathlib import Path
   * import requests
   * def send_file_to_session(openapi_client, session_id: str, local_file_path: str, prompt: str) -> None:
   *     path = Path(local_file_path)
   *     source_name = path.name                        # Example: "report.md"
   *     file_ext = path.suffix.lstrip(".").lower()     # Example: "md" (lowercase, without a leading dot)
   *     # 1. Create a session attachment upload task (POST /openapi/v1/agent/sessions/{sessionId}/attachments/upload-tasks)
   *     create_resp = openapi_client.create_attachments_upload_task(
   *         session_id=session_id,
   *         body={
   *             "sourceName": source_name,
   *             "fileExtension": file_ext,
   *         },
   *     )
   *     upload_task = create_resp["data"]
   *     file_id = upload_task["fileId"]
   *     workspace_path = upload_task["workspacePath"]
   *     # 2. Upload the file directly to OSS via multipart/form-data before expiresAt (no OpenAPI signature headers required)
   *     # Note: All fields in formFields must be submitted as-is and placed before the file field (the default data + files order in requests satisfies this)
   *     with path.open("rb") as file_obj:
   *         oss_resp = requests.post(
   *             upload_task["uploadUrl"],
   *             data=upload_task["formFields"],
   *             files={"file": (source_name, file_obj, "application/octet-stream")},
   *             timeout=60,
   *         )
   *     if oss_resp.status_code not in (200, 204):
   *         raise RuntimeError(f"OSS form upload failed: HTTP {oss_resp.status_code}, {oss_resp.text}")
   *     # 3. Confirm attachment upload completion and write to the session workspace (PUT /openapi/v1/agent/sessions/{sessionId}/attachments/upload-tasks/{fileId}/finish)
   *     openapi_client.finish_attachments_upload_task(
   *         session_id=session_id,
   *         file_id=file_id,
   *         body={
   *             "sourceName": source_name,
   *             "fileExtension": file_ext,
   *             "workspacePath": workspace_path,
   *         },
   *     )
   *     # 4. Send a message with attachments and consume the SSE event stream (POST /openapi/v1/agent/sessions/{sessionId}/messages)
   *     sse_events = openapi_client.send_message(
   *         session_id=session_id,
   *         body={
   *             "type": "MESSAGE",
   *             "content": prompt,
   *             "attachments": [
   *                 {
   *                     "fileId": file_id,
   *                     "sourceName": source_name,
   *                     "fileExtension": file_ext,
   *                     "workspacePath": workspace_path,
   *                 }
   *             ],
   *         },
   *     )
   *     for event in sse_events:
   *         if event["type"] in ("TEXT_MESSAGE_CONTENT", "TEXT_MESSAGE_CHUNK"):
   *             print(event.get("delta", ""), end="", flush=True)
   *         elif event["type"] == "RUN_ERROR":
   *             raise RuntimeError(f"Run error: {event.get(\\"code\\")} - {event.get(\\"message\\")}")
   *         elif event["type"] == "RUN_FINISHED":
   *             # outcome.type being "success" indicates completion; if it is "interrupt", continue replying according to the interrupt protocol
   *             break
   * ```
   * 
   * @param request - CreateAttachmentsUploadTaskRequest
   * @returns CreateAttachmentsUploadTaskResponse
   */
  async createAttachmentsUploadTask(sessionId: string, request: $_model.CreateAttachmentsUploadTaskRequest): Promise<$_model.CreateAttachmentsUploadTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.createAttachmentsUploadTaskWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Creates a session.
   * 
   * @remarks
   * Creates a session and returns the session information. Use the returned sessionId for subsequent operations such as sending messages, querying records, and updating the session.
   * 
   * @param request - CreateSessionRequest
   * @param headers - CreateSessionHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns CreateSessionResponse
   */
  async createSessionWithOptions(request: $_model.CreateSessionRequest, headers: $_model.CreateSessionHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.CreateSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xOpenAgentIdempotencyKey)) {
      realHeaders["X-OpenAgent-Idempotency-Key"] = String(headers.xOpenAgentIdempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "CreateSession",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.CreateSessionResponse>(await this.callApi(params, req, runtime), new $_model.CreateSessionResponse({}));
  }

  /**
   * Creates a session.
   * 
   * @remarks
   * Creates a session and returns the session information. Use the returned sessionId for subsequent operations such as sending messages, querying records, and updating the session.
   * 
   * @param request - CreateSessionRequest
   * @returns CreateSessionResponse
   */
  async createSession(request: $_model.CreateSessionRequest): Promise<$_model.CreateSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.CreateSessionHeaders({ });
    return await this.createSessionWithOptions(request, headers, runtime);
  }

  /**
   * Deletes a session.
   * 
   * @remarks
   * Deletes a specified session. Returns a 404 Session.NotFound error if the session does not exist or has been deleted.
   * 
   * @param request - DeleteSessionRequest
   * @param headers - DeleteSessionHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns DeleteSessionResponse
   */
  async deleteSessionWithOptions(sessionId: string, request: $_model.DeleteSessionRequest, headers: $_model.DeleteSessionHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.DeleteSessionResponse> {
    request.validate();
    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xOpenAgentIdempotencyKey)) {
      realHeaders["X-OpenAgent-Idempotency-Key"] = String(headers.xOpenAgentIdempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
    });
    let params = new $OpenApiUtil.Params({
      action: "DeleteSession",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}`,
      method: "DELETE",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.DeleteSessionResponse>(await this.callApi(params, req, runtime), new $_model.DeleteSessionResponse({}));
  }

  /**
   * Deletes a session.
   * 
   * @remarks
   * Deletes a specified session. Returns a 404 Session.NotFound error if the session does not exist or has been deleted.
   * 
   * @param request - DeleteSessionRequest
   * @returns DeleteSessionResponse
   */
  async deleteSession(sessionId: string, request: $_model.DeleteSessionRequest): Promise<$_model.DeleteSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.DeleteSessionHeaders({ });
    return await this.deleteSessionWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Completes a session attachment upload task.
   * 
   * @remarks
   * Confirms that a single attachment for a specified session has been uploaded to Object Storage Service (OSS) and written to the session workspace. To send a file to a session, you must complete CreateAttachmentsUploadTask, OSS form-based direct upload, and SendMessage in sequence.
   * ### Attachment upload limits
   * The default configurations for session attachment uploads are as follows. The actual limits are subject to the effective server-side configuration.
   * - **Supported image formats (lowercase extensions without a leading dot)**: `jpg`, `jpeg`, `png`, `bmp`, and `webp`.
   * - **Supported document and compressed archive formats (lowercase extensions without a leading dot)**:
   *   - Text documents: `md`, `markdown`, `pdf`, `doc`, `docx`, `dot`, `dotx`, `docm`, `dotm`, `rtf`, and `odt`.
   *   - Spreadsheet data: `xls`, `xlsx`, `xlsm`, `csv`, and `tsv`.
   *   - Presentations: `ppt`, `pptx`, `potx`, `pptm`, `potm`, and `ppsm`.
   *   - Compressed archives: `zip`, `tar`, `gz`, `tgz`, `bz2`, and `xz`.
   * - **Maximum size of a single file**: `100 MB` (`104,857,600` bytes).
   * - **Maximum number of attachments per session message**: A single message can contain up to **5 images** and **3 documents or compressed archive files**.
   * ### Orchestration flow for session file upload and sending
   * To send a local file to a session and trigger processing, follow these four steps in order. Perform Steps 1 to 3 for each file to be sent. If you want to send multiple files in a single message, you can include all confirmed files in the `attachments` array in Step 4.
   * 1. **Create an upload task (`CreateAttachmentsUploadTask`)**: Pass the `sessionId`, the original file name `sourceName`, and the lowercase file extension without a leading dot `fileExtension` to obtain the `fileId`, `workspacePath`, `uploadUrl`, `formFields`, and `expiresAt`. If the file extension is not allowed, the API operation directly returns HTTP `400` (`InvalidParameter.FileExtensionNotAllowed`).
   * 2. **Upload the file directly to OSS (`HTTP POST uploadUrl`)**: Before `expiresAt` expires, send a `multipart/form-data` form upload request to `uploadUrl`. You must submit all signature key-value pairs in `formFields` as form fields exactly as they are, and place them before the binary file field `file`. This request is sent directly to OSS and does not carry Alibaba Cloud OpenAPI signature headers. A successful upload returns HTTP `200` or `204`. If the maximum size of a single file is exceeded, OSS returns HTTP `400`.
   * 3. **Confirm upload completion (`FinishAttachmentsUploadTask`)**: Pass the `sessionId`, `fileId`, and the `sourceName`, `fileExtension`, and `workspacePath` that are consistent with those in Step 1 to confirm that the file has been written to the session workspace. You cannot reference the attachment in a message before completing this step.
   * 4. **Send a message with attachments (`SendMessage`)**: Pass the `fileId`, `sourceName`, `fileExtension`, `workspacePath`, and message text `content` in the `attachments` list, and consume the execution progress and results through the Server-Sent Events (SSE) event stream. If the number of attachments in a single message exceeds the limit, HTTP `429` `QuotaExceeded.AttachmentCount` is returned.
   * ```python
   * from pathlib import Path
   * import requests
   * def send_file_to_session(openapi_client, session_id: str, local_file_path: str, prompt: str) -> None:
   *     path = Path(local_file_path)
   *     source_name = path.name                        # Example: "report.md"
   *     file_ext = path.suffix.lstrip(".").lower()     # Example: "md" (lowercase, without a leading dot)
   *     # 1. Create a session attachment upload task (POST /openapi/v1/agent/sessions/{sessionId}/attachments/upload-tasks)
   *     create_resp = openapi_client.create_attachments_upload_task(
   *         session_id=session_id,
   *         body={
   *             "sourceName": source_name,
   *             "fileExtension": file_ext,
   *         },
   *     )
   *     upload_task = create_resp["data"]
   *     file_id = upload_task["fileId"]
   *     workspace_path = upload_task["workspacePath"]
   *     # 2. Upload the file directly to OSS via multipart/form-data before expiresAt (no OpenAPI signature headers required)
   *     # Note: All fields in formFields must be submitted exactly as they are and placed before the file field (the default data + files order in requests meets this requirement)
   *     with path.open("rb") as file_obj:
   *         oss_resp = requests.post(
   *             upload_task["uploadUrl"],
   *             data=upload_task["formFields"],
   *             files={"file": (source_name, file_obj, "application/octet-stream")},
   *             timeout=60,
   *         )
   *     if oss_resp.status_code not in (200, 204):
   *         raise RuntimeError(f"OSS form upload failed: HTTP {oss_resp.status_code}, {oss_resp.text}")
   *     # 3. Confirm that the attachment upload is complete and written to the session workspace (PUT /openapi/v1/agent/sessions/{sessionId}/attachments/upload-tasks/{fileId}/finish)
   *     openapi_client.finish_attachments_upload_task(
   *         session_id=session_id,
   *         file_id=file_id,
   *         body={
   *             "sourceName": source_name,
   *             "fileExtension": file_ext,
   *             "workspacePath": workspace_path,
   *         },
   *     )
   *     # 4. Send a message with attachments and consume the SSE event stream (POST /openapi/v1/agent/sessions/{sessionId}/messages)
   *     sse_events = openapi_client.send_message(
   *         session_id=session_id,
   *         body={
   *             "type": "MESSAGE",
   *             "content": prompt,
   *             "attachments": [
   *                 {
   *                     "fileId": file_id,
   *                     "sourceName": source_name,
   *                     "fileExtension": file_ext,
   *                     "workspacePath": workspace_path,
   *                 }
   *             ],
   *         },
   *     )
   *     for event in sse_events:
   *         if event["type"] in ("TEXT_MESSAGE_CONTENT", "TEXT_MESSAGE_CHUNK"):
   *             print(event.get("delta", ""), end="", flush=True)
   *         elif event["type"] == "RUN_ERROR":
   *             raise RuntimeError(f"Execution error: {event.get(\\"code\\")} - {event.get(\\"message\\")}")
   *         elif event["type"] == "RUN_FINISHED":
   *             # If outcome.type is "success", the execution is complete. If it is "interrupt", continue replying according to the interrupt protocol.
   *             break
   * ```
   * 
   * @param request - FinishAttachmentsUploadTaskRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns FinishAttachmentsUploadTaskResponse
   */
  async finishAttachmentsUploadTaskWithOptions(sessionId: string, fileId: string, request: $_model.FinishAttachmentsUploadTaskRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.FinishAttachmentsUploadTaskResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileExtension)) {
      body["fileExtension"] = request.fileExtension;
    }

    if (!$dara.isNull(request.sourceName)) {
      body["sourceName"] = request.sourceName;
    }

    if (!$dara.isNull(request.workspacePath)) {
      body["workspacePath"] = request.workspacePath;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "FinishAttachmentsUploadTask",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/attachments/upload-tasks/${$dara.URL.percentEncode(fileId)}/finish`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.FinishAttachmentsUploadTaskResponse>(await this.callApi(params, req, runtime), new $_model.FinishAttachmentsUploadTaskResponse({}));
  }

  /**
   * Completes a session attachment upload task.
   * 
   * @remarks
   * Confirms that a single attachment for a specified session has been uploaded to Object Storage Service (OSS) and written to the session workspace. To send a file to a session, you must complete CreateAttachmentsUploadTask, OSS form-based direct upload, and SendMessage in sequence.
   * ### Attachment upload limits
   * The default configurations for session attachment uploads are as follows. The actual limits are subject to the effective server-side configuration.
   * - **Supported image formats (lowercase extensions without a leading dot)**: `jpg`, `jpeg`, `png`, `bmp`, and `webp`.
   * - **Supported document and compressed archive formats (lowercase extensions without a leading dot)**:
   *   - Text documents: `md`, `markdown`, `pdf`, `doc`, `docx`, `dot`, `dotx`, `docm`, `dotm`, `rtf`, and `odt`.
   *   - Spreadsheet data: `xls`, `xlsx`, `xlsm`, `csv`, and `tsv`.
   *   - Presentations: `ppt`, `pptx`, `potx`, `pptm`, `potm`, and `ppsm`.
   *   - Compressed archives: `zip`, `tar`, `gz`, `tgz`, `bz2`, and `xz`.
   * - **Maximum size of a single file**: `100 MB` (`104,857,600` bytes).
   * - **Maximum number of attachments per session message**: A single message can contain up to **5 images** and **3 documents or compressed archive files**.
   * ### Orchestration flow for session file upload and sending
   * To send a local file to a session and trigger processing, follow these four steps in order. Perform Steps 1 to 3 for each file to be sent. If you want to send multiple files in a single message, you can include all confirmed files in the `attachments` array in Step 4.
   * 1. **Create an upload task (`CreateAttachmentsUploadTask`)**: Pass the `sessionId`, the original file name `sourceName`, and the lowercase file extension without a leading dot `fileExtension` to obtain the `fileId`, `workspacePath`, `uploadUrl`, `formFields`, and `expiresAt`. If the file extension is not allowed, the API operation directly returns HTTP `400` (`InvalidParameter.FileExtensionNotAllowed`).
   * 2. **Upload the file directly to OSS (`HTTP POST uploadUrl`)**: Before `expiresAt` expires, send a `multipart/form-data` form upload request to `uploadUrl`. You must submit all signature key-value pairs in `formFields` as form fields exactly as they are, and place them before the binary file field `file`. This request is sent directly to OSS and does not carry Alibaba Cloud OpenAPI signature headers. A successful upload returns HTTP `200` or `204`. If the maximum size of a single file is exceeded, OSS returns HTTP `400`.
   * 3. **Confirm upload completion (`FinishAttachmentsUploadTask`)**: Pass the `sessionId`, `fileId`, and the `sourceName`, `fileExtension`, and `workspacePath` that are consistent with those in Step 1 to confirm that the file has been written to the session workspace. You cannot reference the attachment in a message before completing this step.
   * 4. **Send a message with attachments (`SendMessage`)**: Pass the `fileId`, `sourceName`, `fileExtension`, `workspacePath`, and message text `content` in the `attachments` list, and consume the execution progress and results through the Server-Sent Events (SSE) event stream. If the number of attachments in a single message exceeds the limit, HTTP `429` `QuotaExceeded.AttachmentCount` is returned.
   * ```python
   * from pathlib import Path
   * import requests
   * def send_file_to_session(openapi_client, session_id: str, local_file_path: str, prompt: str) -> None:
   *     path = Path(local_file_path)
   *     source_name = path.name                        # Example: "report.md"
   *     file_ext = path.suffix.lstrip(".").lower()     # Example: "md" (lowercase, without a leading dot)
   *     # 1. Create a session attachment upload task (POST /openapi/v1/agent/sessions/{sessionId}/attachments/upload-tasks)
   *     create_resp = openapi_client.create_attachments_upload_task(
   *         session_id=session_id,
   *         body={
   *             "sourceName": source_name,
   *             "fileExtension": file_ext,
   *         },
   *     )
   *     upload_task = create_resp["data"]
   *     file_id = upload_task["fileId"]
   *     workspace_path = upload_task["workspacePath"]
   *     # 2. Upload the file directly to OSS via multipart/form-data before expiresAt (no OpenAPI signature headers required)
   *     # Note: All fields in formFields must be submitted exactly as they are and placed before the file field (the default data + files order in requests meets this requirement)
   *     with path.open("rb") as file_obj:
   *         oss_resp = requests.post(
   *             upload_task["uploadUrl"],
   *             data=upload_task["formFields"],
   *             files={"file": (source_name, file_obj, "application/octet-stream")},
   *             timeout=60,
   *         )
   *     if oss_resp.status_code not in (200, 204):
   *         raise RuntimeError(f"OSS form upload failed: HTTP {oss_resp.status_code}, {oss_resp.text}")
   *     # 3. Confirm that the attachment upload is complete and written to the session workspace (PUT /openapi/v1/agent/sessions/{sessionId}/attachments/upload-tasks/{fileId}/finish)
   *     openapi_client.finish_attachments_upload_task(
   *         session_id=session_id,
   *         file_id=file_id,
   *         body={
   *             "sourceName": source_name,
   *             "fileExtension": file_ext,
   *             "workspacePath": workspace_path,
   *         },
   *     )
   *     # 4. Send a message with attachments and consume the SSE event stream (POST /openapi/v1/agent/sessions/{sessionId}/messages)
   *     sse_events = openapi_client.send_message(
   *         session_id=session_id,
   *         body={
   *             "type": "MESSAGE",
   *             "content": prompt,
   *             "attachments": [
   *                 {
   *                     "fileId": file_id,
   *                     "sourceName": source_name,
   *                     "fileExtension": file_ext,
   *                     "workspacePath": workspace_path,
   *                 }
   *             ],
   *         },
   *     )
   *     for event in sse_events:
   *         if event["type"] in ("TEXT_MESSAGE_CONTENT", "TEXT_MESSAGE_CHUNK"):
   *             print(event.get("delta", ""), end="", flush=True)
   *         elif event["type"] == "RUN_ERROR":
   *             raise RuntimeError(f"Execution error: {event.get(\\"code\\")} - {event.get(\\"message\\")}")
   *         elif event["type"] == "RUN_FINISHED":
   *             # If outcome.type is "success", the execution is complete. If it is "interrupt", continue replying according to the interrupt protocol.
   *             break
   * ```
   * 
   * @param request - FinishAttachmentsUploadTaskRequest
   * @returns FinishAttachmentsUploadTaskResponse
   */
  async finishAttachmentsUploadTask(sessionId: string, fileId: string, request: $_model.FinishAttachmentsUploadTaskRequest): Promise<$_model.FinishAttachmentsUploadTaskResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.finishAttachmentsUploadTaskWithOptions(sessionId, fileId, request, headers, runtime);
  }

  /**
   * Retrieves the download link for a scheduled job artifact.
   * 
   * @remarks
   * Retrieves a temporary HTTPS download link for a specified scheduled job artifact. You can first query scheduled jobs and their artifact information by calling ListAuthorizedJobSchedules and ListJobScheduleArtifacts, and then call this operation to obtain the temporary download link. The link is valid until the time specified by expiresAt.
   * 
   * @param request - GetJobWorkspaceFileUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetJobWorkspaceFileUrlResponse
   */
  async getJobWorkspaceFileUrlWithOptions(jobScheduleId: string, jobExecutionId: string, request: $_model.GetJobWorkspaceFileUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetJobWorkspaceFileUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.path)) {
      query["path"] = request.path;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetJobWorkspaceFileUrl",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/job-schedules/${$dara.URL.percentEncode(jobScheduleId)}/executions/${$dara.URL.percentEncode(jobExecutionId)}/workspace/files/download-url`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetJobWorkspaceFileUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetJobWorkspaceFileUrlResponse({}));
  }

  /**
   * Retrieves the download link for a scheduled job artifact.
   * 
   * @remarks
   * Retrieves a temporary HTTPS download link for a specified scheduled job artifact. You can first query scheduled jobs and their artifact information by calling ListAuthorizedJobSchedules and ListJobScheduleArtifacts, and then call this operation to obtain the temporary download link. The link is valid until the time specified by expiresAt.
   * 
   * @param request - GetJobWorkspaceFileUrlRequest
   * @returns GetJobWorkspaceFileUrlResponse
   */
  async getJobWorkspaceFileUrl(jobScheduleId: string, jobExecutionId: string, request: $_model.GetJobWorkspaceFileUrlRequest): Promise<$_model.GetJobWorkspaceFileUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getJobWorkspaceFileUrlWithOptions(jobScheduleId, jobExecutionId, request, headers, runtime);
  }

  /**
   * Queries the read-only mode.
   * 
   * @remarks
   * Queries the read-only mode switch for the current account. The switch is enabled by default if not configured.
   * 
   * @param request - GetReadonlyModeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetReadonlyModeResponse
   */
  async getReadonlyModeWithOptions(request: $_model.GetReadonlyModeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetReadonlyModeResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetReadonlyMode",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/user/configs/readonly`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetReadonlyModeResponse>(await this.callApi(params, req, runtime), new $_model.GetReadonlyModeResponse({}));
  }

  /**
   * Queries the read-only mode.
   * 
   * @remarks
   * Queries the read-only mode switch for the current account. The switch is enabled by default if not configured.
   * 
   * @param request - GetReadonlyModeRequest
   * @returns GetReadonlyModeResponse
   */
  async getReadonlyMode(request: $_model.GetReadonlyModeRequest): Promise<$_model.GetReadonlyModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getReadonlyModeWithOptions(request, headers, runtime);
  }

  /**
   * Queries a run.
   * 
   * @remarks
   * Queries the status and interrupt information of a specified run.
   * 
   * @param request - GetRunRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetRunResponse
   */
  async getRunWithOptions(sessionId: string, runId: string, request: $_model.GetRunRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetRunResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetRun",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/runs/${$dara.URL.percentEncode(runId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetRunResponse>(await this.callApi(params, req, runtime), new $_model.GetRunResponse({}));
  }

  /**
   * Queries a run.
   * 
   * @remarks
   * Queries the status and interrupt information of a specified run.
   * 
   * @param request - GetRunRequest
   * @returns GetRunResponse
   */
  async getRun(sessionId: string, runId: string, request: $_model.GetRunRequest): Promise<$_model.GetRunResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getRunWithOptions(sessionId, runId, request, headers, runtime);
  }

  /**
   * Queries a session.
   * 
   * @remarks
   * Queries the title, status, pinning information, and the ID and status of the most recent run of a specified session.
   * 
   * @param request - GetSessionRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetSessionResponse
   */
  async getSessionWithOptions(sessionId: string, request: $_model.GetSessionRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetSessionResponse> {
    request.validate();
    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
    });
    let params = new $OpenApiUtil.Params({
      action: "GetSession",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetSessionResponse>(await this.callApi(params, req, runtime), new $_model.GetSessionResponse({}));
  }

  /**
   * Queries a session.
   * 
   * @remarks
   * Queries the title, status, pinning information, and the ID and status of the most recent run of a specified session.
   * 
   * @param request - GetSessionRequest
   * @returns GetSessionResponse
   */
  async getSession(sessionId: string, request: $_model.GetSessionRequest): Promise<$_model.GetSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getSessionWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Retrieves the download link for a session workspace file.
   * 
   * @remarks
   * Retrieves a temporary HTTPS download link for a specified session workspace file. The path is obtained from the file paths returned by ListWorkspaceFiles, and the link is valid until the time specified by expiresAt.
   * 
   * @param request - GetWorkspaceFileUrlRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns GetWorkspaceFileUrlResponse
   */
  async getWorkspaceFileUrlWithOptions(sessionId: string, request: $_model.GetWorkspaceFileUrlRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.GetWorkspaceFileUrlResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.path)) {
      query["path"] = request.path;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "GetWorkspaceFileUrl",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/workspace/files/download-url`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.GetWorkspaceFileUrlResponse>(await this.callApi(params, req, runtime), new $_model.GetWorkspaceFileUrlResponse({}));
  }

  /**
   * Retrieves the download link for a session workspace file.
   * 
   * @remarks
   * Retrieves a temporary HTTPS download link for a specified session workspace file. The path is obtained from the file paths returned by ListWorkspaceFiles, and the link is valid until the time specified by expiresAt.
   * 
   * @param request - GetWorkspaceFileUrlRequest
   * @returns GetWorkspaceFileUrlResponse
   */
  async getWorkspaceFileUrl(sessionId: string, request: $_model.GetWorkspaceFileUrlRequest): Promise<$_model.GetWorkspaceFileUrlResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.getWorkspaceFileUrlWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Lists session artifacts.
   * 
   * @remarks
   * Performs a paging query on the list of artifact files generated in regular sessions associated with the current identity. Supports filtering by file type and file name substring. Results are sorted in descending order by file modification time. After obtaining the sessionId and path of a returned entry, you can call GetWorkspaceFileUrl to obtain a temporary download URL.
   * 
   * @param request - ListArtifactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListArtifactsResponse
   */
  async listArtifactsWithOptions(request: $_model.ListArtifactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListArtifactsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileTypes)) {
      query["fileTypes"] = request.fileTypes;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListArtifacts",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/artifacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.ListArtifactsResponse({}));
  }

  /**
   * Lists session artifacts.
   * 
   * @remarks
   * Performs a paging query on the list of artifact files generated in regular sessions associated with the current identity. Supports filtering by file type and file name substring. Results are sorted in descending order by file modification time. After obtaining the sessionId and path of a returned entry, you can call GetWorkspaceFileUrl to obtain a temporary download URL.
   * 
   * @param request - ListArtifactsRequest
   * @returns ListArtifactsResponse
   */
  async listArtifacts(request: $_model.ListArtifactsRequest): Promise<$_model.ListArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listArtifactsWithOptions(request, headers, runtime);
  }

  /**
   * Lists the scheduled tasks with artifact permissions.
   * 
   * @remarks
   * Performs a paging query of the scheduled nodes for which the current identity has the artifact viewing permission (openagent:ListJobScheduleArtifacts) and that contain at least one valid artifact record. The list includes both enabled and disabled nodes. After you obtain the jobScheduleId, you can invoke ListJobScheduleArtifacts to query the artifact files of the scheduled node.
   * 
   * @param request - ListAuthorizedJobSchedulesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListAuthorizedJobSchedulesResponse
   */
  async listAuthorizedJobSchedulesWithOptions(request: $_model.ListAuthorizedJobSchedulesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListAuthorizedJobSchedulesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListAuthorizedJobSchedules",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/authorized-job-schedules`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListAuthorizedJobSchedulesResponse>(await this.callApi(params, req, runtime), new $_model.ListAuthorizedJobSchedulesResponse({}));
  }

  /**
   * Lists the scheduled tasks with artifact permissions.
   * 
   * @remarks
   * Performs a paging query of the scheduled nodes for which the current identity has the artifact viewing permission (openagent:ListJobScheduleArtifacts) and that contain at least one valid artifact record. The list includes both enabled and disabled nodes. After you obtain the jobScheduleId, you can invoke ListJobScheduleArtifacts to query the artifact files of the scheduled node.
   * 
   * @param request - ListAuthorizedJobSchedulesRequest
   * @returns ListAuthorizedJobSchedulesResponse
   */
  async listAuthorizedJobSchedules(request: $_model.ListAuthorizedJobSchedulesRequest): Promise<$_model.ListAuthorizedJobSchedulesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listAuthorizedJobSchedulesWithOptions(request, headers, runtime);
  }

  /**
   * Lists the artifacts of a scheduled task.
   * 
   * @remarks
   * Performs a paging query for the list of artifact files generated across all executions of the specified scheduled task. Supports filtering by file category and literal substring of the file name. The results are sorted in descending order by file modification time. You can call ListAuthorizedJobSchedules to obtain a jobScheduleId with artifact viewing permissions, and then pass it to this operation to query the artifact details under the task.
   * 
   * @param request - ListJobScheduleArtifactsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListJobScheduleArtifactsResponse
   */
  async listJobScheduleArtifactsWithOptions(jobScheduleId: string, request: $_model.ListJobScheduleArtifactsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListJobScheduleArtifactsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.fileTypes)) {
      query["fileTypes"] = request.fileTypes;
    }

    if (!$dara.isNull(request.keyword)) {
      query["keyword"] = request.keyword;
    }

    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListJobScheduleArtifacts",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/job-schedules/${$dara.URL.percentEncode(jobScheduleId)}/artifacts`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListJobScheduleArtifactsResponse>(await this.callApi(params, req, runtime), new $_model.ListJobScheduleArtifactsResponse({}));
  }

  /**
   * Lists the artifacts of a scheduled task.
   * 
   * @remarks
   * Performs a paging query for the list of artifact files generated across all executions of the specified scheduled task. Supports filtering by file category and literal substring of the file name. The results are sorted in descending order by file modification time. You can call ListAuthorizedJobSchedules to obtain a jobScheduleId with artifact viewing permissions, and then pass it to this operation to query the artifact details under the task.
   * 
   * @param request - ListJobScheduleArtifactsRequest
   * @returns ListJobScheduleArtifactsResponse
   */
  async listJobScheduleArtifacts(jobScheduleId: string, request: $_model.ListJobScheduleArtifactsRequest): Promise<$_model.ListJobScheduleArtifactsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listJobScheduleArtifactsWithOptions(jobScheduleId, request, headers, runtime);
  }

  /**
   * Lists messages.
   * 
   * @remarks
   * Performs a paged query on the message timeline of a specified session. Use the returned nextToken for paging to retrieve the next page.
   * 
   * @param request - ListMessagesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListMessagesResponse
   */
  async listMessagesWithOptions(sessionId: string, request: $_model.ListMessagesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListMessagesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.runId)) {
      query["runId"] = request.runId;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListMessages",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/messages`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListMessagesResponse>(await this.callApi(params, req, runtime), new $_model.ListMessagesResponse({}));
  }

  /**
   * Lists messages.
   * 
   * @remarks
   * Performs a paged query on the message timeline of a specified session. Use the returned nextToken for paging to retrieve the next page.
   * 
   * @param request - ListMessagesRequest
   * @returns ListMessagesResponse
   */
  async listMessages(sessionId: string, request: $_model.ListMessagesRequest): Promise<$_model.ListMessagesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listMessagesWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Lists the sessions.
   * 
   * @remarks
   * Performs a paged query for the list of sessions accessible to the identity used to invoke the API. Use the returned nextToken to retrieve the next page.
   * 
   * @param request - ListSessionsRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListSessionsResponse
   */
  async listSessionsWithOptions(request: $_model.ListSessionsRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListSessionsResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListSessions",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListSessionsResponse>(await this.callApi(params, req, runtime), new $_model.ListSessionsResponse({}));
  }

  /**
   * Lists the sessions.
   * 
   * @remarks
   * Performs a paged query for the list of sessions accessible to the identity used to invoke the API. Use the returned nextToken to retrieve the next page.
   * 
   * @param request - ListSessionsRequest
   * @returns ListSessionsResponse
   */
  async listSessions(request: $_model.ListSessionsRequest): Promise<$_model.ListSessionsResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listSessionsWithOptions(request, headers, runtime);
  }

  /**
   * Lists files in a session workspace.
   * 
   * @remarks
   * Lists files in a specified session workspace by using a paged query. Supports paging and filtering by path prefix or file type. After obtaining the file path, you can invoke GetWorkspaceFileUrl to obtain a temporary download URL.
   * 
   * @param request - ListWorkspaceFilesRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns ListWorkspaceFilesResponse
   */
  async listWorkspaceFilesWithOptions(sessionId: string, request: $_model.ListWorkspaceFilesRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.ListWorkspaceFilesResponse> {
    request.validate();
    let query : {[key: string ]: any} = { };
    if (!$dara.isNull(request.maxResults)) {
      query["maxResults"] = request.maxResults;
    }

    if (!$dara.isNull(request.nextToken)) {
      query["nextToken"] = request.nextToken;
    }

    if (!$dara.isNull(request.prefix)) {
      query["prefix"] = request.prefix;
    }

    if (!$dara.isNull(request.type)) {
      query["type"] = request.type;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      query: OpenApiUtil.query(query),
    });
    let params = new $OpenApiUtil.Params({
      action: "ListWorkspaceFiles",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/workspace/files`,
      method: "GET",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.ListWorkspaceFilesResponse>(await this.callApi(params, req, runtime), new $_model.ListWorkspaceFilesResponse({}));
  }

  /**
   * Lists files in a session workspace.
   * 
   * @remarks
   * Lists files in a specified session workspace by using a paged query. Supports paging and filtering by path prefix or file type. After obtaining the file path, you can invoke GetWorkspaceFileUrl to obtain a temporary download URL.
   * 
   * @param request - ListWorkspaceFilesRequest
   * @returns ListWorkspaceFilesResponse
   */
  async listWorkspaceFiles(sessionId: string, request: $_model.ListWorkspaceFilesRequest): Promise<$_model.ListWorkspaceFilesResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.listWorkspaceFilesWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Sends a message.
   * 
   * @remarks
   * Sends a message to a specified session, submits interrupt handling results, or reconnects to a specified run. Returns the run progress and results through a Server-Sent Events (SSE) stream.
   * 
   * @param request - SendMessageRequest
   * @param headers - SendMessageHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendMessageResponse
   */
  async *sendMessageWithSSE(sessionId: string, request: $_model.SendMessageRequest, headers: $_model.SendMessageHeaders, runtime: $dara.RuntimeOptions): AsyncGenerator<$_model.SendMessageResponse, any, unknown> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachments)) {
      body["attachments"] = request.attachments;
    }

    if (!$dara.isNull(request.commands)) {
      body["commands"] = request.commands;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.modelId)) {
      body["modelId"] = request.modelId;
    }

    if (!$dara.isNull(request.resume)) {
      body["resume"] = request.resume;
    }

    if (!$dara.isNull(request.runId)) {
      body["runId"] = request.runId;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xOpenAgentIdempotencyKey)) {
      realHeaders["X-OpenAgent-Idempotency-Key"] = String(headers.xOpenAgentIdempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendMessage",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/messages`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    let sseResp = await this.callSSEApi(params, req, runtime);

    for await (let resp of sseResp) {
      if (!$dara.isNull(resp.event) && !$dara.isNull(resp.event.data)) {
        let data = resp.event.data;
        yield $dara.cast<$_model.SendMessageResponse>({
          statusCode: resp.statusCode,
          headers: resp.headers,
          id: resp.event.id,
          event: resp.event.event,
          body: data,
        }, new $_model.SendMessageResponse({}));
      }

    }
  }

  /**
   * Sends a message.
   * 
   * @remarks
   * Sends a message to a specified session, submits interrupt handling results, or reconnects to a specified run. Returns the run progress and results through a Server-Sent Events (SSE) stream.
   * 
   * @param request - SendMessageRequest
   * @param headers - SendMessageHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns SendMessageResponse
   */
  async sendMessageWithOptions(sessionId: string, request: $_model.SendMessageRequest, headers: $_model.SendMessageHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.SendMessageResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.attachments)) {
      body["attachments"] = request.attachments;
    }

    if (!$dara.isNull(request.commands)) {
      body["commands"] = request.commands;
    }

    if (!$dara.isNull(request.content)) {
      body["content"] = request.content;
    }

    if (!$dara.isNull(request.modelId)) {
      body["modelId"] = request.modelId;
    }

    if (!$dara.isNull(request.resume)) {
      body["resume"] = request.resume;
    }

    if (!$dara.isNull(request.runId)) {
      body["runId"] = request.runId;
    }

    if (!$dara.isNull(request.type)) {
      body["type"] = request.type;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xOpenAgentIdempotencyKey)) {
      realHeaders["X-OpenAgent-Idempotency-Key"] = String(headers.xOpenAgentIdempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "SendMessage",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}/messages`,
      method: "POST",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "string",
    });
    return $dara.cast<$_model.SendMessageResponse>(await this.callApi(params, req, runtime), new $_model.SendMessageResponse({}));
  }

  /**
   * Sends a message.
   * 
   * @remarks
   * Sends a message to a specified session, submits interrupt handling results, or reconnects to a specified run. Returns the run progress and results through a Server-Sent Events (SSE) stream.
   * 
   * @param request - SendMessageRequest
   * @returns SendMessageResponse
   */
  async sendMessage(sessionId: string, request: $_model.SendMessageRequest): Promise<$_model.SendMessageResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.SendMessageHeaders({ });
    return await this.sendMessageWithOptions(sessionId, request, headers, runtime);
  }

  /**
   * Updates the read-only mode.
   * 
   * @remarks
   * Enables or disables read-only mode for the current account.
   * 
   * @param request - UpdateReadonlyModeRequest
   * @param headers - map
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateReadonlyModeResponse
   */
  async updateReadonlyModeWithOptions(request: $_model.UpdateReadonlyModeRequest, headers: {[key: string ]: string}, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateReadonlyModeResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.value)) {
      body["value"] = request.value;
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: headers,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateReadonlyMode",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/user/configs/readonly`,
      method: "PUT",
      authType: "AK",
      style: "ROA",
      reqBodyType: "formData",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateReadonlyModeResponse>(await this.callApi(params, req, runtime), new $_model.UpdateReadonlyModeResponse({}));
  }

  /**
   * Updates the read-only mode.
   * 
   * @remarks
   * Enables or disables read-only mode for the current account.
   * 
   * @param request - UpdateReadonlyModeRequest
   * @returns UpdateReadonlyModeResponse
   */
  async updateReadonlyMode(request: $_model.UpdateReadonlyModeRequest): Promise<$_model.UpdateReadonlyModeResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers : {[key: string ]: string} = { };
    return await this.updateReadonlyModeWithOptions(request, headers, runtime);
  }

  /**
   * Updates a session.
   * 
   * @remarks
   * Updates the title or pinned status of a specified session. Specify at least one of the title and pinned fields. Fields that are not passed remain unchanged.
   * 
   * @param request - UpdateSessionRequest
   * @param headers - UpdateSessionHeaders
   * @param runtime - runtime options for this request RuntimeOptions
   * @returns UpdateSessionResponse
   */
  async updateSessionWithOptions(sessionId: string, request: $_model.UpdateSessionRequest, headers: $_model.UpdateSessionHeaders, runtime: $dara.RuntimeOptions): Promise<$_model.UpdateSessionResponse> {
    request.validate();
    let body : {[key: string ]: any} = { };
    if (!$dara.isNull(request.pinned)) {
      body["pinned"] = request.pinned;
    }

    if (!$dara.isNull(request.title)) {
      body["title"] = request.title;
    }

    let realHeaders : {[key: string ]: string} = { };
    if (!$dara.isNull(headers.commonHeaders)) {
      realHeaders = headers.commonHeaders;
    }

    if (!$dara.isNull(headers.xOpenAgentIdempotencyKey)) {
      realHeaders["X-OpenAgent-Idempotency-Key"] = String(headers.xOpenAgentIdempotencyKey);
    }

    let req = new $OpenApiUtil.OpenApiRequest({
      headers: realHeaders,
      body: OpenApiUtil.parseToMap(body),
    });
    let params = new $OpenApiUtil.Params({
      action: "UpdateSession",
      version: "2026-08-01",
      protocol: "HTTPS",
      pathname: `/openapi/v1/agent/sessions/${$dara.URL.percentEncode(sessionId)}`,
      method: "PATCH",
      authType: "AK",
      style: "ROA",
      reqBodyType: "json",
      bodyType: "json",
    });
    return $dara.cast<$_model.UpdateSessionResponse>(await this.callApi(params, req, runtime), new $_model.UpdateSessionResponse({}));
  }

  /**
   * Updates a session.
   * 
   * @remarks
   * Updates the title or pinned status of a specified session. Specify at least one of the title and pinned fields. Fields that are not passed remain unchanged.
   * 
   * @param request - UpdateSessionRequest
   * @returns UpdateSessionResponse
   */
  async updateSession(sessionId: string, request: $_model.UpdateSessionRequest): Promise<$_model.UpdateSessionResponse> {
    let runtime = new $dara.RuntimeOptions({ });
    let headers = new $_model.UpdateSessionHeaders({ });
    return await this.updateSessionWithOptions(sessionId, request, headers, runtime);
  }

}
