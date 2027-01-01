// Carres only (not part of Houzs's code): what the maintenance screens need to know of this app (the engine).
import { api } from "../../api/client";
import { readAuthToken } from "../../lib/authToken";
import { appSurfaceForPath } from "../../routing/appSurface";
import { supplierToken } from "../supplier/api";

export const API_BASE = api.baseUrl;
/** No write of this app is asked again by itself. */
export const REPEATABLE = /(?!)/;

const onStaffPage = (): boolean => appSurfaceForPath(window.location.pathname) === "staff";
export const isSignedIn = (): boolean => !!(onStaffPage() ? readAuthToken() : supplierToken.get());

/** The line days ahead is for our own staff, never for a supplier or a customer. */
export const noticeAllowed = (): boolean => onStaffPage() && !!readAuthToken();
