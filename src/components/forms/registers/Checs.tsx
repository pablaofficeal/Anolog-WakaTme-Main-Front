import React from 'react';
import styled from 'styled-components';

const Checkbox = () => {
  return (
    <StyledWrapper>
      <label className="checkbox-wrapper">
        <input type="checkbox" />
        <div className="checkmark">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M20 6L9 17L4 12" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="label">Neon Checkbox</span>
      </label>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
;

export default Checkbox;
