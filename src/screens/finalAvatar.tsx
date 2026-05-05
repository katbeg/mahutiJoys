import {Link} from "react-router";
import {useContext, useEffect} from "react";
import ActivityContext, {IResolvedActivity} from "../contexts/Activity.tsx";

import GeneralContext from "../contexts/Gneral.tsx";
import {ReactSVG} from "react-svg";
import {calcItem} from "../helpers/calcItem.ts";

export function FinalAvatar () {
    const  data  = useContext(GeneralContext);
    const {avatar,resolvedActivities,sendData} = useContext(ActivityContext);

    useEffect(() => {
        sendData();
    }, []);

    let _resolvedActivities = resolvedActivities.map( (item) => {
        return Object.assign({},calcItem(item));
        return item;
    }).sort((a,b)=> {
        return a.r > b.r ? 1 : -1;
    });

    return (<div className={'final-screen ' + avatar?.color}>
        <h1>{data?.contents.finalAvatarScreenHeading3}<br />{data?.contents.finalAvatarScreenHeading2}<br />{data?.contents.finalAvatarScreenHeading1}</h1>
        <div className={"userData"}>
            <div className={"avatar-images-holder"}>
                {avatar && <ReactSVG src={avatar.image} className={'avatar-image'} />}
                {avatar && <ReactSVG src={avatar.image2} className={'avatar-image'} />}
            </div>
            {avatar && <ReactSVG src={avatar.halo} className={'avatar-halo'} />}
            {_resolvedActivities.map((item, index) =>{
                return index > 4 ? '' : <div className={"title-row"}><strong key={index} className={'activity-title activity-'+(index+1)}>{item.activity.selectedSkill}</strong></div>
            })}
        </div>
        <div className={"bottom-row"}>
            <h2>{data?.contents.finalAvatarScreenHeading4}</h2>
            <button className={'btn download'}>להורדת התוצר</button>
        </div>
    </div>);
}