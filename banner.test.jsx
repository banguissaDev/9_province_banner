import { render, screen } from '@testing-library/react';
import ProvincesBanner from './banner.jsx';

describe('ProvincesBanner', () => {
  it('renders the province label', () => {
    render(<ProvincesBanner />);
    expect(screen.getByText(/9 provinces/i)).toBeInTheDocument();
  });

  it('renders the duplicated province flags for the marquee', () => {
    render(<ProvincesBanner />);
    const flags = screen.getAllByRole('img', { name: /Drapeau/i });
    expect(flags).toHaveLength(18);
  });

  it('renders each province name at least once', () => {
    render(<ProvincesBanner />);
    expect(screen.getByText('Estuaire')).toBeInTheDocument();
    expect(screen.getByText('Haut-Ogooué')).toBeInTheDocument();
    expect(screen.getByText('Moyen-Ogooué')).toBeInTheDocument();
    expect(screen.getByText('Ngounié')).toBeInTheDocument();
    expect(screen.getByText('Nyanga')).toBeInTheDocument();
    expect(screen.getByText('Ogooué-Ivindo')).toBeInTheDocument();
    expect(screen.getByText('Ogooué-Lolo')).toBeInTheDocument();
    expect(screen.getByText('Ogooué-Maritime')).toBeInTheDocument();
    expect(screen.getByText('Woleu-Ntem')).toBeInTheDocument();
  });
});
