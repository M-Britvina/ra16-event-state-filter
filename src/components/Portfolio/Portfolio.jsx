import React from "react";
import { ProjectList } from '../ProjectList/ProjectList';
import { Toolbar } from '../Toolbar/Toolbar';

export class Portfolio extends React.Component {
    constructor(props) {
        super(props);
        this.state = { selected: "All" };
    }

    setSelected(filter) {
        this.setState({selected: filter});
    }

    render() {
        const { selected } = this.state;
        const { projects } = this.props;
        return (
            <>
                <Toolbar 
                    filters={["All", "Websites", "Flayers", "Business Cards"]}
                    selected={selected}
                    onSelectFilter={(filter) => this.setSelected(filter)}/>
                <ProjectList projects={selected === "All" ? projects : projects.filter(project => project.category === selected)}/>
            </>
        );
    }
}