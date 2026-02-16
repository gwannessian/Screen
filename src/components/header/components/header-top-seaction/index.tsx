import HeaderActionsIcons from "./componets/header-actions-icons"
import HeaderNameLogo from "./componets/header-name-logo"
import HeaderSearchInput from "./componets/header-search-input"


const HeaderTopSection = () => {
  return (
    <div className="flex justify-around items-center gap-20 px-3 py-2.5">
      <HeaderNameLogo />
      <HeaderSearchInput />
      <HeaderActionsIcons />
    </div>
  )
}

export default HeaderTopSection
