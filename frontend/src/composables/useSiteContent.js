import { ref } from 'vue'
import api from '@/services/api'
import { TEAM_DEPARTMENTS, PARTNERS_GROUPS, MUV_GROUP_PILLARS } from '@/data/aboutData'
import { WORK_PORTFOLIO_SECTIONS, PUBLIC_WORK_DOCUMENTS } from '@/data/portfolioWorkData'

const teamDepartments = ref(structuredClone(TEAM_DEPARTMENTS))
const partnersGroups = ref(structuredClone(PARTNERS_GROUPS))
const muvGroupPillars = ref(structuredClone(MUV_GROUP_PILLARS))
const muvUnitsOverrides = ref({})
const workPortfolioSections = ref(structuredClone(WORK_PORTFOLIO_SECTIONS))
const publicWorkDocuments = ref(structuredClone(PUBLIC_WORK_DOCUMENTS))

let loaded = false
let loadingPromise = null

export function useSiteContent() {
  const loadSiteContent = async (force = false) => {
    if (loaded && !force) return
    if (loadingPromise && !force) return loadingPromise

    loadingPromise = Promise.all([
      api.get('/content/settings/team_departments').catch(() => null),
      api.get('/content/settings/institutional_partners').catch(() => null),
      api.get('/content/settings/muv_group_pillars').catch(() => null),
      api.get('/content/settings/muv_units_overrides').catch(() => null),
      api.get('/content/settings/work_portfolio_sections').catch(() => null),
      api.get('/content/settings/public_work_documents').catch(() => null)
    ])
      .then(([teamRes, partnersRes, pillarsRes, overridesRes, workRes, docsRes]) => {
        const val = (res) => res?.data?.data?.setting?.value

        if (Array.isArray(val(teamRes)) && val(teamRes).length > 0) {
          teamDepartments.value = val(teamRes)
        }
        if (Array.isArray(val(partnersRes)) && val(partnersRes).length > 0) {
          partnersGroups.value = val(partnersRes)
        }
        if (Array.isArray(val(pillarsRes)) && val(pillarsRes).length > 0) {
          muvGroupPillars.value = val(pillarsRes)
        }
        if (val(overridesRes) && typeof val(overridesRes) === 'object') {
          muvUnitsOverrides.value = val(overridesRes)
        }
        if (Array.isArray(val(workRes)) && val(workRes).length > 0) {
          workPortfolioSections.value = val(workRes)
        }
        if (Array.isArray(val(docsRes)) && val(docsRes).length > 0) {
          publicWorkDocuments.value = val(docsRes)
        }
        loaded = true
      })
      .finally(() => {
        loadingPromise = null
      })

    return loadingPromise
  }

  return {
    teamDepartments,
    partnersGroups,
    muvGroupPillars,
    muvUnitsOverrides,
    workPortfolioSections,
    publicWorkDocuments,
    loadSiteContent
  }
}
