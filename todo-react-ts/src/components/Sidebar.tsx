import { type SidebarProps } from "../types/types";

const Sidebar = ({ all_todos, done_todos }: SidebarProps) => {
  return (
    <>
      <input type="checkbox" id="sidebar_toggle" />
      <div id="sidebar">
        <section id="all">
          <div id="all_todos">
            <header
              data-title="All Todos"
              data-total={all_todos.length}
              id="all_header"
              className="active"
            >
              <dl>
                <dt>All Todos</dt>
                <dd>{all_todos.length}</dd>
              </dl>
            </header>
          </div>
          <article id="all_lists">
            {/* {all_todos.map((todo) => (
                        <dl data-title="{{@key}}" data-total="{{this.length}}">
                            <dt><time>{{@key}}</time></dt>
                            <dd>{{this.length}}</dd>
                        </dl>
                    ))}
                    
                    {/each} */}
          </article>
        </section>
        <section className="completed" id="completed_items">
          <div id="completed_todos">
            <header
              data-title="Completed"
              data-total="{{done.length}}"
              id="all_done_header"
            >
              <dl>
                <dt>Completed</dt>
                <dd>{done_todos.length}</dd>
              </dl>
            </header>
          </div>
          <article id="completed_lists">
            {/* {{#each done_todos_by_date}}
                    <dl data-title="{{@key}}" data-total="{{this.length}}" id="{{@key}}">
                        <dt><time>{{@key}}</time></dt>
                        <dd>{{this.length}}</dd>
                    </dl>
                    {{/each}} */}
          </article>
        </section>
      </div>
    </>
  );
};

export default Sidebar;
